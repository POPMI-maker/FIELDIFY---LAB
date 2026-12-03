import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const BookingContext = createContext(null);

const BOOKINGS_STORAGE_KEY = 'fieldify-bookings';

function readStoredBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Builds a local Date object representing when a reservation ends (or its scheduled timestamp)
 * so reservation status automatically flips to 'completed' once current time passes it.
 */
export function getReservationEndTimestamp(booking) {
  if (booking.endTimestamp) {
    const parsedEnd = new Date(booking.endTimestamp);
    if (!Number.isNaN(parsedEnd.getTime())) {
      return parsedEnd;
    }
  }

  // Fallback construction from bookingDate ("YYYY-MM-DD") and timeSlot ("HH:MM - HH:MM")
  const datePart = booking.bookingDate || '';
  const slotParts = (booking.timeSlot || '').split('-');
  const targetTimeText = (slotParts[1] || slotParts[0] || '23:59').trim();

  const combined = new Date(`${datePart}T${targetTimeText}:00`);
  if (!Number.isNaN(combined.getTime())) {
    return combined;
  }

  return new Date(booking.reservationDateTime || Date.now());
}

export function computeBookingStatus(booking, referenceNow = new Date()) {
  const reservationTime = getReservationEndTimestamp(booking);
  return referenceNow.getTime() > reservationTime.getTime() ? 'completed' : 'active';
}

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(readStoredBookings);
  const [nowTick, setNowTick] = useState(() => new Date());

  // Refresh clock every 30 seconds so active reservations seamlessly transition to completed
  useEffect(() => {
    const timer = setInterval(() => {
      setNowTick(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const persistBookings = (nextList) => {
    setBookings(nextList);
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }
  };

  const addBooking = (payload) => {
    const newBooking = {
      id: `FLD-${String(Date.now()).slice(-6)}`,
      fieldId: String(payload.field.id),
      fieldName: payload.field.name,
      location: payload.field.location,
      sportType: payload.field.sportType,
      rating: payload.field.rating,
      price: Number(payload.field.price),
      bookingDate: payload.bookingDate,
      timeSlot: payload.timeSlot,
      reservationDateTime: payload.reservationDateTime,
      startTimestamp: payload.startTimestamp,
      endTimestamp: payload.endTimestamp,
      notes: payload.notes.trim(),
      bookedBy: payload.bookedBy || 'Guest Athlete',
      createdAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...bookings];
    persistBookings(updated);
    return newBooking;
  };

  const isSlotTaken = (fieldId, bookingDate, timeSlot) => {
    return bookings.some(
      (item) =>
        String(item.fieldId) === String(fieldId) &&
        item.bookingDate === bookingDate &&
        item.timeSlot === timeSlot &&
        computeBookingStatus(item, nowTick) === 'active'
    );
  };

  const seedSampleBookings = () => {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const formatYMD = (dateObj) => {
      const y = dateObj.getFullYear();
      const m = String(dateObj.getMonth() + 1).padStart(2, '0');
      const d = String(dateObj.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const pastDate = formatYMD(yesterday);
    const futureDate = formatYMD(tomorrow);

    const sampleRecords = [
      {
        id: 'FLD-804219',
        fieldId: '2',
        fieldName: 'FO Field',
        location: 'Jakarta Pusat',
        sportType: 'basketball',
        rating: 4.8,
        price: 200000,
        bookingDate: futureDate,
        timeSlot: '18:00 - 19:00',
        reservationDateTime: `${futureDate}T18:00`,
        startTimestamp: new Date(`${futureDate}T18:00:00`).toISOString(),
        endTimestamp: new Date(`${futureDate}T19:00:00`).toISOString(),
        notes: 'Full-court 5v5 scrimmage, scoreboard requested.',
        bookedBy: 'Demo Athlete',
        createdAt: now.toISOString(),
      },
      {
        id: 'FLD-719304',
        fieldId: '1',
        fieldName: 'Lapangan GN',
        location: 'Jakarta Selatan',
        sportType: 'futsal',
        rating: 4.5,
        price: 120000,
        bookingDate: pastDate,
        timeSlot: '16:00 - 17:00',
        reservationDateTime: `${pastDate}T16:00`,
        startTimestamp: new Date(`${pastDate}T16:00:00`).toISOString(),
        endTimestamp: new Date(`${pastDate}T17:00:00`).toISOString(),
        notes: 'Need two sets of team bibs and match ball.',
        bookedBy: 'Demo Athlete',
        createdAt: yesterday.toISOString(),
      },
    ];

    persistBookings([...sampleRecords, ...bookings]);
  };

  const clearBookings = () => {
    persistBookings([]);
  };

  const enrichedBookings = useMemo(() => {
    return bookings.map((item) => ({
      ...item,
      status: computeBookingStatus(item, nowTick),
    }));
  }, [bookings, nowTick]);

  const summary = useMemo(() => {
    const total = enrichedBookings.length;
    const active = enrichedBookings.filter((item) => item.status === 'active').length;
    const completed = enrichedBookings.filter((item) => item.status === 'completed').length;
    return { total, active, completed };
  }, [enrichedBookings]);

  const value = useMemo(
    () => ({
      bookings: enrichedBookings,
      summary,
      addBooking,
      isSlotTaken,
      seedSampleBookings,
      clearBookings,
    }),
    [enrichedBookings, summary]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}
