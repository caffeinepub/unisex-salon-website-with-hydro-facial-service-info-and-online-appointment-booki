// Centralized contact information for Big Boss Unisex Salon
export const SALON_INFO = {
  name: 'BIG BOSS UNISEX SALON',
  address: {
    line1: 'Akra Maruti, GJ SH 5',
    line2: 'Sanjan - Umbergaon Rd',
    city: 'Umbergaon Town, Valsad',
    state: 'Gujarat',
    zip: '396170',
    full: 'Akra Maruti, GJ SH 5, Sanjan - Umbergaon Rd, Umbergaon Town, Valsad, Gujarat 396170',
  },
  phones: {
    primary: '+91 9662466262',
    secondary: '+91 9104223338',
  },
  email: 'nitursen@gmail.com',
  hours: {
    weekdays: 'Monday - Sunday: 9:00 AM - 10:00 PM',
    display: ['Monday - Sunday', '9:00 AM - 10:00 PM'],
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
};

// Helper to generate Google Maps directions URL
export function getDirectionsUrl(): string {
  const destination = encodeURIComponent(SALON_INFO.address.full);
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}
