export const SPORT_VISUALS = {
  futsal: {
    label: 'Futsal',
    surface: 'FIFA-Grade Synthetic Turf • Indoor Floodlit',
    imageUrl:
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Indoor Soccer / Futsal Pitch',
  },
  basketball: {
    label: 'Basketball',
    surface: 'Pro Maple Hardwood • Electronic Scoreboard',
    imageUrl:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Basketball Court Arena',
  },
  badminton: {
    label: 'Badminton',
    surface: 'BWF Anti-Slip PVC Mat • Glare-Free LED',
    imageUrl:
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Badminton Court & Shuttlecock',
  },
  tennis: {
    label: 'Tennis',
    surface: 'Acrylic Hard Court • Championship Netting',
    imageUrl:
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Championship Tennis Court',
  },
  volleyball: {
    label: 'Volleyball',
    surface: 'Cushioned Tarkett Floor • Competition Net',
    imageUrl:
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Volleyball Match Court',
  },
  swimming: {
    label: 'Swimming',
    surface: 'Olympic 50m Heated Lanes • Locker Suite',
    imageUrl:
      'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Lap Swimming Pool',
  },
  general: {
    label: 'Multi-Sport',
    surface: 'All-Weather Performance Surface',
    imageUrl:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80',
    credit: 'Unsplash — Athletic Track & Multi-Sport Arena',
  },
};

export function getSportVisual(sportType) {
  const key = String(sportType || 'general').trim().toLowerCase();
  return SPORT_VISUALS[key] || {
    ...SPORT_VISUALS.general,
    label: key.charAt(0).toUpperCase() + key.slice(1),
  };
}

export const AVAILABLE_TIME_SLOTS = [
  '07:00 - 08:00',
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 11:00',
  '13:00 - 14:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
  '17:00 - 18:00',
  '18:00 - 19:00',
  '19:00 - 20:00',
  '20:00 - 21:00',
  '21:00 - 22:00',
];

export const CITIES_LIST = [
  'Jakarta Selatan',
  'Jakarta Pusat',
  'Jakarta Barat',
  'Jakarta Timur',
  'Jakarta Utara',
  'Bandung',
  'Surabaya',
  'Tangerang',
  'Depok',
  'Bekasi',
  'Medan',
  'Semarang',
  'Makassar',
  'Yogyakarta',
  'Denpasar',
];

export const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
];
