/**
 * Convert a JavaScript Date to nanoseconds (bigint) for backend
 */
export function dateToNanoseconds(date: Date): bigint {
  return BigInt(date.getTime()) * BigInt(1_000_000);
}

/**
 * Convert nanoseconds (bigint) from backend to JavaScript Date
 */
export function nanosecondsToDate(nanoseconds: bigint): Date {
  return new Date(Number(nanoseconds / BigInt(1_000_000)));
}

/**
 * Format appointment time for display
 */
export function formatAppointmentTime(nanoseconds: bigint): string {
  const date = nanosecondsToDate(nanoseconds);
  return date.toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format time slot for display (time only, no date)
 * Returns format like "09:00 AM", "01:00 PM", "08:00 PM"
 * Uses deterministic formatting with 2-digit hours and uppercase AM/PM
 */
export function formatTimeSlot(nanoseconds: bigint): string {
  const date = nanosecondsToDate(nanoseconds);
  
  // Use Intl.DateTimeFormat with formatToParts for deterministic output
  const formatter = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  
  const parts = formatter.formatToParts(date);
  let hour = '';
  let minute = '';
  let dayPeriod = '';
  
  for (const part of parts) {
    if (part.type === 'hour') {
      hour = part.value;
    } else if (part.type === 'minute') {
      minute = part.value;
    } else if (part.type === 'dayPeriod') {
      // Normalize to uppercase AM/PM
      dayPeriod = part.value.toUpperCase();
    }
  }
  
  // Ensure consistent format: "hh:mm AM" or "hh:mm PM"
  return `${hour}:${minute} ${dayPeriod}`;
}

/**
 * Format date in dd-mm-yyyy format for display
 */
export function formatDateDDMMYYYY(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

/**
 * Check if a timestamp is in the future
 */
export function isFutureTime(nanoseconds: bigint): boolean {
  const now = Date.now();
  const timestamp = Number(nanoseconds / BigInt(1_000_000));
  return timestamp > now;
}
