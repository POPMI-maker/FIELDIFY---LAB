const idrFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

export function formatCurrency(amount) {
  const numeric = Number(amount) || 0;
  return `IDR ${idrFormatter.format(numeric)}`;
}

export function formatSportName(sportType) {
  const raw = String(sportType || '').trim();
  if (!raw) return 'Sport';
  return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
}

export function formatDisplayDate(dateString) {
  if (!dateString) return 'Not selected';
  const candidate = dateString.includes('T')
    ? new Date(dateString)
    : new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(candidate.getTime())) return dateString;

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(candidate);
}

export function getLocalDatetimeInputMin() {
  const now = new Date();
  // Round up to the next hour for convenient default/min selection
  const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
  const year = nextHour.getFullYear();
  const month = String(nextHour.getMonth() + 1).padStart(2, '0');
  const day = String(nextHour.getDate()).padStart(2, '0');
  const hours = String(nextHour.getHours()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:00`;
}

export function getDefaultBookingDateTime() {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}T17:00`;
}
