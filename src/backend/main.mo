import Map "mo:core/Map";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
    phone : Text;
    email : ?Text;
  };

  public type AppointmentStatus = {
    #pending;
    #completed;
    #cancelled;
  };

  public type Appointment = {
    id : Nat;
    customerName : Text;
    phone : Text;
    email : ?Text;
    notes : ?Text;
    service : Text;
    appointmentTime : Int;
    status : AppointmentStatus;
    bookedBy : Principal;
  };

  var nextAppointmentId = 1;

  let appointments = Map.empty<Nat, Appointment>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let businessHours : {
    openingTime : Int;
    closingTime : Int;
    slotInterval : Int;
  } = {
    openingTime = 9 * 60 * 60 * 1000000000; // 9am in nanoseconds
    closingTime = 22 * 60 * 60 * 1000000000; // 10pm in nanoseconds
    slotInterval = 30 * 60 * 1000000000; // 30min
  };

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Appointment booking (accessible to all including guests)
  public shared ({ caller }) func createAppointment(
    customerName : Text,
    phone : Text,
    email : ?Text,
    notes : ?Text,
    service : Text,
    appointmentTime : Int,
  ) : async Nat {
    // Validate appointment time is in the future
    let now = Time.now();
    if (appointmentTime <= now) {
      Runtime.trap("Appointment time must be in the future");
    };

    // Validate business hours
    if (not isWithinBusinessHoursInternal(appointmentTime)) {
      Runtime.trap("Appointment time outside business hours");
    };

    // Check if slot is already taken
    for (appointment in appointments.values()) {
      if (appointment.appointmentTime == appointmentTime and appointment.status == #pending) {
        Runtime.trap("Time slot is unavailable");
      };
    };

    let appointment : Appointment = {
      id = nextAppointmentId;
      customerName;
      phone;
      email;
      notes;
      service;
      appointmentTime;
      status = #pending;
      bookedBy = caller;
    };

    appointments.add(nextAppointmentId, appointment);
    let appointmentId = nextAppointmentId;
    nextAppointmentId += 1;
    appointmentId;
  };

  // Get single appointment (owner or admin only)
  public query ({ caller }) func getAppointment(id : Nat) : async Appointment {
    switch (appointments.get(id)) {
      case (?appointment) {
        // Allow access if caller is the one who booked it or is an admin
        if (caller != appointment.bookedBy and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own appointments");
        };
        appointment;
      };
      case (null) {
        Runtime.trap("Appointment not found");
      };
    };
  };

  // Check if time is within business hours (query helper)
  public query func isWithinBusinessHours(appointmentTime : Int) : async Bool {
    isWithinBusinessHoursInternal(appointmentTime);
  };

  private func isWithinBusinessHoursInternal(appointmentTime : Int) : Bool {
    let timeOfDay = Int.abs(appointmentTime) % (24 * 60 * 60 * 1000000000);
    timeOfDay >= businessHours.openingTime and timeOfDay < businessHours.closingTime;
  };

  // Admin-only: Update appointment status
  public shared ({ caller }) func updateAppointmentStatus(id : Nat, status : AppointmentStatus) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update appointment status");
    };

    switch (appointments.get(id)) {
      case (?appointment) {
        appointments.add(id, { appointment with status });
      };
      case (null) {
        Runtime.trap("Appointment not found");
      };
    };
  };

  // Admin-only: Get all appointments
  // The salon owner should be assigned the #admin role to access this function
  public query ({ caller }) func getAllAppointments() : async [Appointment] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all appointments");
    };
    appointments.values().toArray();
  };

  // Get available time slots (accessible to all)
  public query func getAvailableSlots(date : Int) : async [Int] {
    let dayStart = (date / (24 * 60 * 60 * 1000000000)) * (24 * 60 * 60 * 1000000000);
    let now = Time.now();

    var slots : [Int] = [];
    var currentSlot = dayStart + businessHours.openingTime;
    let dayEnd = dayStart + businessHours.closingTime;

    while (currentSlot < dayEnd) {
      // Only include future slots
      if (currentSlot > now) {
        // Check if slot is available
        var isAvailable = true;
        for (appointment in appointments.values()) {
          if (appointment.appointmentTime == currentSlot and appointment.status == #pending) {
            isAvailable := false;
          };
        };

        if (isAvailable) {
          slots := slots.concat([currentSlot]);
        };
      };

      currentSlot += businessHours.slotInterval;
    };

    slots;
  };
};
