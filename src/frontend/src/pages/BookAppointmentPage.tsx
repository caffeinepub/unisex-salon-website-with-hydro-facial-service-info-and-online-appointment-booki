import { useState, useEffect } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle, Loader2, ArrowLeft, ArrowRight, CalendarIcon, Clock } from 'lucide-react';
import { useCreateAppointment, useGetAvailableSlots } from '@/hooks/useAppointments';
import { formatAppointmentTime, formatDateDDMMYYYY, dateToNanoseconds, nanosecondsToDate } from '@/lib/dateTime';
import BookingStepper from '@/components/booking/BookingStepper';
import ServiceCardOption from '@/components/booking/ServiceCardOption';

// Fixed hourly time options from 9 AM to 8 PM
const FIXED_TIME_OPTIONS = [
  { label: '09:00 AM', hour: 9 },
  { label: '10:00 AM', hour: 10 },
  { label: '11:00 AM', hour: 11 },
  { label: '12:00 PM', hour: 12 },
  { label: '01:00 PM', hour: 13 },
  { label: '02:00 PM', hour: 14 },
  { label: '03:00 PM', hour: 15 },
  { label: '04:00 PM', hour: 16 },
  { label: '05:00 PM', hour: 17 },
  { label: '06:00 PM', hour: 18 },
  { label: '07:00 PM', hour: 19 },
  { label: '08:00 PM', hour: 20 },
];

export default function BookAppointmentPage() {
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as { service?: string };
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedSlot, setSelectedSlot] = useState<bigint | undefined>(undefined);
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    notes: '',
    service: '',
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: availableSlots, isLoading: slotsLoading } = useGetAvailableSlots(
    selectedDate ? dateToNanoseconds(selectedDate) : undefined
  );

  const createAppointment = useCreateAppointment();

  const services = [
    'Haircut',
    'Styling',
    'Hair Colour',
    'Hair Treatment',
    'Hydro Facial',
  ];

  const steps = [
    { number: 1, label: 'Service' },
    { number: 2, label: 'Date & Time' },
    { number: 3, label: 'Details' },
  ];

  // Pre-select service from URL if available
  useEffect(() => {
    if (searchParams?.service && services.includes(searchParams.service)) {
      setFormData(prev => ({ ...prev, service: searchParams.service || '' }));
    }
  }, [searchParams?.service]);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!selectedSlot || !formData.service || !formData.customerName || !formData.phone) {
      return;
    }

    try {
      await createAppointment.mutateAsync({
        customerName: formData.customerName,
        phone: formData.phone,
        email: formData.email || null,
        notes: formData.notes || null,
        service: formData.service,
        appointmentTime: selectedSlot,
      });
      setShowSuccess(true);
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  // Map fixed hourly options to available backend slots
  const getAvailableFixedTimes = () => {
    if (!selectedDate || !availableSlots) {
      return [];
    }

    return FIXED_TIME_OPTIONS.map((timeOption) => {
      // Find matching slot from backend for this hour
      const matchingSlot = availableSlots.find((slot) => {
        const slotDate = nanosecondsToDate(slot);
        return slotDate.getHours() === timeOption.hour && slotDate.getMinutes() === 0;
      });

      return {
        label: timeOption.label,
        hour: timeOption.hour,
        slot: matchingSlot,
        available: !!matchingSlot,
      };
    });
  };

  const availableFixedTimes = getAvailableFixedTimes();
  const hasAnyAvailableTime = availableFixedTimes.some((time) => time.available);

  const canProceedFromStep1 = formData.service !== '';
  const canProceedFromStep2 = selectedDate && selectedSlot;
  const canSubmit = formData.customerName && formData.phone;

  if (showSuccess) {
    return (
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <Card className="border-primary/50 bg-gradient-to-br from-card via-card to-primary/5 shadow-premium-lg">
            <CardContent className="p-8 md:p-12 text-center">
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Appointment Confirmed!</h2>
              <div className="space-y-2 text-lg mb-8">
                <p>
                  <span className="font-semibold">Service:</span> {formData.service}
                </p>
                <p>
                  <span className="font-semibold">Date & Time:</span>{' '}
                  {selectedSlot && formatAppointmentTime(selectedSlot)}
                </p>
                <p>
                  <span className="font-semibold">Name:</span> {formData.customerName}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span> {formData.phone}
                </p>
              </div>
              <p className="text-muted-foreground mb-8">
                We've received your booking request. We look forward to seeing you at Big Boss Unisex Salon!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate({ to: '/' })}
                  variant="outline"
                  className="border-primary/30 hover:bg-primary/10"
                >
                  Back to Home
                </Button>
                <Button
                  onClick={() => {
                    setShowSuccess(false);
                    setCurrentStep(1);
                    setFormData({ customerName: '', phone: '', email: '', notes: '', service: '' });
                    setSelectedDate(undefined);
                    setSelectedSlot(undefined);
                  }}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Book Another Appointment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Book Your <span className="text-primary">Appointment</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Reserve your spot for a premium salon experience
          </p>
        </div>

        {/* Stepper */}
        <BookingStepper currentStep={currentStep} steps={steps} />

        {/* Step Content */}
        <div className="mt-8">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <Card className="border-border/50 shadow-premium">
              <CardHeader>
                <CardTitle className="text-2xl">Select Service</CardTitle>
                <CardDescription>Choose the service you'd like to book</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {services.map((service) => (
                  <ServiceCardOption
                    key={service}
                    service={service}
                    selected={formData.service === service}
                    onClick={() => setFormData({ ...formData, service })}
                  />
                ))}
              </CardContent>
            </Card>
          )}

          {/* Step 2: Date & Time Selection */}
          {currentStep === 2 && (
            <Card className="border-border/50 shadow-premium">
              <CardHeader>
                <CardTitle className="text-2xl">Choose Date & Time</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Date Selection Row */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <CalendarIcon className="h-5 w-5" />
                    <Label className="text-base font-medium">Select Date</Label>
                  </div>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal h-11 border-border/50 hover:border-primary/50"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 opacity-50" />
                        {selectedDate ? formatDateDDMMYYYY(selectedDate) : <span className="text-muted-foreground">dd-mm-yyyy</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => {
                          setSelectedDate(date);
                          setSelectedSlot(undefined);
                        }}
                        disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Selection Row */}
                {selectedDate && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-primary">
                      <Clock className="h-5 w-5" />
                      <Label className="text-base font-medium">Select Time</Label>
                    </div>
                    {slotsLoading ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      </div>
                    ) : hasAnyAvailableTime ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                        {availableFixedTimes.map((timeOption) => (
                          <Button
                            key={timeOption.label}
                            type="button"
                            variant={selectedSlot === timeOption.slot ? 'default' : 'outline'}
                            onClick={() => timeOption.slot && setSelectedSlot(timeOption.slot)}
                            disabled={!timeOption.available}
                            className={`h-11 ${
                              selectedSlot === timeOption.slot
                                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                : timeOption.available
                                ? 'border-border/50 hover:border-primary/50 hover:bg-primary/5'
                                : 'opacity-40 cursor-not-allowed'
                            }`}
                          >
                            {timeOption.label}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <Alert className="border-border/50">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>No available slots for this date. Please choose another date.</AlertDescription>
                      </Alert>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Step 3: Customer Details */}
          {currentStep === 3 && (
            <Card className="border-border/50 shadow-premium">
              <CardHeader>
                <CardTitle className="text-2xl">Your Information</CardTitle>
                <CardDescription>We'll use this to confirm your appointment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Special Requests (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any special requests or preferences..."
                    rows={3}
                  />
                </div>

                {/* Summary */}
                <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border/50">
                  <h4 className="font-semibold mb-2">Booking Summary</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p><span className="font-medium text-foreground">Service:</span> {formData.service}</p>
                    <p><span className="font-medium text-foreground">Date & Time:</span> {selectedSlot && formatAppointmentTime(selectedSlot)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error Message */}
          {createAppointment.isError && (
            <Alert variant="destructive" className="mt-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {createAppointment.error instanceof Error
                  ? createAppointment.error.message.includes('unavailable')
                    ? 'This time slot is no longer available. Please select another time.'
                    : createAppointment.error.message
                  : 'Failed to book appointment. Please try again.'}
              </AlertDescription>
            </Alert>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="rounded-full px-8 h-12 border-border/50 hover:border-primary/50 hover:bg-primary/5 min-w-[140px]"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            {currentStep < 3 ? (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !canProceedFromStep1) ||
                  (currentStep === 2 && !canProceedFromStep2)
                }
                className="rounded-full px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold min-w-[140px]"
              >
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!canSubmit || createAppointment.isPending}
                className="rounded-full px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold min-w-[140px]"
              >
                {createAppointment.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
