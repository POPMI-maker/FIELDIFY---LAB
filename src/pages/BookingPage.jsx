import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck2, Clock, Sparkles, Trophy } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import SelectDropdown from '../components/forms/SelectDropdown';
import DateTimeInput from '../components/forms/DateTimeInput';
import TextAreaInput from '../components/forms/TextAreaInput';
import CheckboxInput from '../components/forms/CheckboxInput';
import FieldPreviewCard from '../components/fields/FieldPreviewCard';
import BookingConfirmation from '../components/booking/BookingConfirmation';
import { fetchAllFields } from '../services/fieldService';
import { AVAILABLE_TIME_SLOTS } from '../utils/fieldAssets';
import {
  formatCurrency,
  formatSportName,
  getDefaultBookingDateTime,
  getLocalDatetimeInputMin,
} from '../utils/formatters';
import { validateBookingForm } from '../utils/validation';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';

const NOTE_PRESETS = [
  'Standard court setup',
  'Need match ball / shuttlecocks',
  'Friendly team scrimmage',
  'None',
];

export default function BookingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFieldId = searchParams.get('fieldId') || '';

  const { addBooking, isSlotTaken } = useBookings();
  const { currentUser } = useAuth();

  const [fields, setFields] = useState([]);
  const [loadingFields, setLoadingFields] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const [values, setValues] = useState(() => {
    const defaultDT = getDefaultBookingDateTime();
    return {
      fieldId: initialFieldId,
      reservationDateTime: defaultDT,
      timeSlot: '17:00 - 18:00',
      notes: '',
      agreePolicy: false,
    };
  });
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoadingFields(true);
      setFetchError('');
      try {
        const data = await fetchAllFields();
        if (!active) return;
        setFields(data);

        setValues((prev) => {
          const requestedId = searchParams.get('fieldId') || prev.fieldId;
          const exists = data.some((f) => String(f.id) === String(requestedId));
          return {
            ...prev,
            fieldId: exists ? String(requestedId) : data[0]?.id ? String(data[0].id) : '',
          };
        });
      } catch (err) {
        if (active) {
          setFetchError(err.message || 'Unable to load courts for booking.');
        }
      } finally {
        if (active) setLoadingFields(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [searchParams]);

  const selectedField = useMemo(
    () => fields.find((item) => String(item.id) === String(values.fieldId)) || null,
    [fields, values.fieldId]
  );

  const selectedDateOnly = useMemo(() => {
    if (!values.reservationDateTime) return '';
    return String(values.reservationDateTime).split('T')[0];
  }, [values.reservationDateTime]);

  const fieldSelectOptions = useMemo(
    () =>
      fields.map((field) => ({
        value: String(field.id),
        label: `${field.name} — ${formatSportName(field.sportType)} (${field.location} • ${formatCurrency(field.price)}/hr)`,
      })),
    [fields]
  );

  const slotSelectOptions = useMemo(() => {
    return AVAILABLE_TIME_SLOTS.map((slot) => {
      const taken =
        values.fieldId && selectedDateOnly
          ? isSlotTaken(values.fieldId, selectedDateOnly, slot)
          : false;
      return {
        value: slot,
        label: taken ? `${slot} (Reserved)` : `${slot} — Available`,
        disabled: taken,
      };
    });
  }, [values.fieldId, selectedDateOnly, isSlotTaken]);

  const clearFieldError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[fieldName];
        return copy;
      });
    }
  };

  const handleFieldChange = (event) => {
    const nextFieldId = event.target.value;
    setValues((prev) => ({ ...prev, fieldId: nextFieldId }));
    if (nextFieldId) {
      setSearchParams({ fieldId: nextFieldId }, { replace: true });
    }
    clearFieldError('fieldId');
    clearFieldError('timeSlot');
  };

  const handleDateTimeChange = (event) => {
    const nextDT = event.target.value;
    let syncedSlot = values.timeSlot;

    if (nextDT && nextDT.includes('T')) {
      const timePart = nextDT.split('T')[1] || '';
      const hourPrefix = timePart.slice(0, 2);
      const matchingSlot = AVAILABLE_TIME_SLOTS.find((slot) =>
        slot.startsWith(`${hourPrefix}:00`)
      );
      if (matchingSlot) {
        syncedSlot = matchingSlot;
      }
    }

    setValues((prev) => ({
      ...prev,
      reservationDateTime: nextDT,
      timeSlot: syncedSlot,
    }));
    clearFieldError('reservationDateTime');
    clearFieldError('timeSlot');
  };

  const handleSlotChange = (nextSlot) => {
    const startHourText = nextSlot.split('-')[0].trim();
    const baseDate =
      selectedDateOnly || getDefaultBookingDateTime().split('T')[0];

    setValues((prev) => ({
      ...prev,
      timeSlot: nextSlot,
      reservationDateTime: `${baseDate}T${startHourText}`,
    }));
    clearFieldError('timeSlot');
    clearFieldError('reservationDateTime');
  };

  const handleNotesChange = (event) => {
    setValues((prev) => ({ ...prev, notes: event.target.value }));
    clearFieldError('notes');
  };

  const handlePolicyChange = (event) => {
    setValues((prev) => ({ ...prev, agreePolicy: event.target.checked }));
    clearFieldError('agreePolicy');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const allowedFieldIds = fields.map((f) => String(f.id));
    const validationErrors = validateBookingForm(values, {
      allowedFieldIds,
      allowedSlots: AVAILABLE_TIME_SLOTS,
      isSlotTaken,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const targetEl = document.querySelector(`[name="${firstKey}"]`);
      if (targetEl) targetEl.focus();
      return;
    }

    const slotParts = values.timeSlot.split('-');
    const startClock = slotParts[0].trim();
    const endClock = slotParts[1].trim();

    const startDateObj = new Date(`${selectedDateOnly}T${startClock}:00`);
    const endDateObj = new Date(`${selectedDateOnly}T${endClock}:00`);

    const savedBooking = addBooking({
      field: selectedField,
      bookingDate: selectedDateOnly,
      timeSlot: values.timeSlot,
      reservationDateTime: values.reservationDateTime,
      startTimestamp: startDateObj.toISOString(),
      endTimestamp: endDateObj.toISOString(),
      notes: values.notes,
      bookedBy: currentUser?.username || 'Guest Athlete',
    });

    setConfirmedBooking(savedBooking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setValues((prev) => ({
      ...prev,
      notes: '',
      agreePolicy: false,
    }));
    setErrors({});
  };

  if (confirmedBooking) {
    return (
      <PageLayout>
        <BookingConfirmation
          booking={confirmedBooking}
          onBookAnother={handleBookAnother}
        />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1C2A06]/15 pb-6 sm:flex-row sm:items-end dark:border-[#C9F31D]/15">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1C2A06]/20 bg-[#C9F31D] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B0B0B]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              COURT RESERVATION • 04/05
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0B0B] dark:text-[#F6FFD9]">
              Reserve Your Sports Facility
            </h1>
            <p className="mt-1 text-sm text-[#526633] dark:text-[#93A870]">
              Choose a court, pick your preferred date and available hourly slot, and add any
              match notes below.
            </p>
          </div>
        </div>

        {fetchError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-500/30 bg-white p-6 text-center dark:bg-[#13190C]"
          >
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">{fetchError}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Booking Form Column */}
            <section className="rounded-3xl border border-[#1C2A06]/18 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-[#C9F31D]/20 dark:bg-[#13190C]">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <SelectDropdown
                  id="booking-field-select"
                  name="fieldId"
                  label="Select Sports Field"
                  value={values.fieldId}
                  onChange={handleFieldChange}
                  options={fieldSelectOptions}
                  placeholder={loadingFields ? 'Loading available courts...' : 'Select a sports court'}
                  icon={Trophy}
                  required
                  hint="Switch courts anytime to compare hourly rates and surface specs."
                  error={errors.fieldId}
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <DateTimeInput
                    id="booking-datetime"
                    name="reservationDateTime"
                    type="datetime-local"
                    label="Booking Date & Check-In Time"
                    value={values.reservationDateTime}
                    onChange={handleDateTimeChange}
                    min={getLocalDatetimeInputMin()}
                    step={3600}
                    required
                    hint="Operating hours: 07:00 to 22:00 daily."
                    error={errors.reservationDateTime}
                  />

                  <SelectDropdown
                    id="booking-slot-select"
                    name="timeSlot"
                    label="Available Time Slot (1 Hour)"
                    value={values.timeSlot}
                    onChange={(e) => handleSlotChange(e.target.value)}
                    options={slotSelectOptions}
                    placeholder="Choose a time slot"
                    icon={Clock}
                    required
                    hint="Synced with your selected check-in hour."
                    error={errors.timeSlot}
                  />
                </div>

                {/* Quick Visual Time Slot Matrix */}
                <div>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
                    Quick-Pick Time Slots
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {AVAILABLE_TIME_SLOTS.map((slot) => {
                      const taken =
                        values.fieldId && selectedDateOnly
                          ? isSlotTaken(values.fieldId, selectedDateOnly, slot)
                          : false;
                      const active = values.timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={taken}
                          onClick={() => handleSlotChange(slot)}
                          className={[
                            'font-mono-tech rounded-xl border px-2.5 py-2 text-xs font-semibold transition',
                            taken
                              ? 'cursor-not-allowed border-[#1C2A06]/10 bg-black/5 text-[#526633]/50 line-through dark:border-white/10 dark:bg-white/5 dark:text-white/30'
                              : active
                                ? 'border-[#1C2A06] bg-[#C9F31D] font-bold text-[#0B0B0B] shadow-xs'
                                : 'border-[#1C2A06]/20 bg-[#F6FFD9]/40 text-[#0B0B0B] hover:border-[#1C2A06]/50 dark:border-[#C9F31D]/20 dark:bg-[#0B0B0B]/50 dark:text-[#F6FFD9] dark:hover:border-[#C9F31D]/50',
                          ].join(' ')}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Notes TextArea + Quick Chips */}
                <div className="space-y-2">
                  <TextAreaInput
                    id="booking-notes"
                    name="notes"
                    label="Additional Notes & Equipment Requests"
                    value={values.notes}
                    onChange={handleNotesChange}
                    rows={3}
                    maxLength={250}
                    placeholder="Add team notes, ball/racket rental requests, or write 'None'..."
                    required
                    hint="Required field — select a quick note below or enter custom instructions."
                    error={errors.notes}
                  />
                  <div className="flex flex-wrap items-center gap-1.5">
                    {NOTE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setValues((prev) => ({ ...prev, notes: preset }));
                          clearFieldError('notes');
                        }}
                        className="rounded-lg border border-[#1C2A06]/20 bg-[#F6FFD9]/60 px-2.5 py-1 text-xs font-medium text-[#1C2A06] transition hover:bg-[#C9F31D]/50 dark:border-[#C9F31D]/20 dark:bg-[#1C2A06]/50 dark:text-[#D4E4B5] dark:hover:border-[#C9F31D]/50"
                      >
                        + {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <CheckboxInput
                  id="booking-policy-check"
                  name="agreePolicy"
                  checked={values.agreePolicy}
                  onChange={handlePolicyChange}
                  required
                  label="I confirm this reservation schedule and venue check-in rules"
                  description="Non-marking athletic footwear is required on all indoor courts."
                  error={errors.agreePolicy}
                />

                <button
                  type="submit"
                  disabled={loadingFields}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0B0B0B] px-6 py-3.5 text-sm font-extrabold text-[#C9F31D] shadow-md transition hover:bg-[#1C2A06] disabled:opacity-50 dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
                >
                  <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm Court Reservation</span>
                </button>
              </form>
            </section>

            {/* Live Selected Field Preview Column */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              <FieldPreviewCard
                field={selectedField}
                bookingDate={selectedDateOnly}
                timeSlot={values.timeSlot}
              />
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
