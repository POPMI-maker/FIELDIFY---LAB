import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  History,
  MapPin,
  PlusCircle,
  Sparkles,
} from 'lucide-react';
import { formatCurrency, formatDisplayDate } from '../../utils/formatters';
import SportBadge from '../fields/SportBadge';

export default function BookingConfirmation({ booking, onBookAnother }) {
  return (
    <section
      aria-live="polite"
      className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#1C2A06]/20 bg-white shadow-xl dark:border-[#C9F31D]/30 dark:bg-[#13190C]"
    >
      {/* Lime Banner Header */}
      <div className="bg-lime-hero-dark relative overflow-hidden px-6 py-8 text-center text-[#F6FFD9] sm:px-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9F31D] text-[#0B0B0B] shadow-lg">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#C9F31D]/40 bg-[#1C2A06]/80 px-3 py-1 text-xs font-semibold text-[#C9F31D]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          BOOKING CONFIRMED • {booking.id}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Your Court Is Reserved!
        </h2>
        <p className="mt-1.5 text-sm text-[#F6FFD9]/80">
          Present your booking reference at the venue reception 10 minutes before tip-off.
        </p>
      </div>

      {/* Receipt Details */}
      <div className="space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1C2A06]/15 bg-[#F6FFD9]/60 p-4 dark:border-[#C9F31D]/20 dark:bg-[#1C2A06]/45">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
              RESERVED FACILITY
            </p>
            <h3 className="text-lg font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
              {booking.fieldName}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[#526633] dark:text-[#93A870]">
              <MapPin className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
              <span>{booking.location}</span>
            </p>
          </div>
          <SportBadge sportType={booking.sportType} size="md" />
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#1C2A06]/12 p-3.5 dark:border-[#C9F31D]/15">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-[#526633] dark:text-[#93A870]">
              <Calendar className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
              Booking Date
            </dt>
            <dd className="mt-1 text-sm font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
              {formatDisplayDate(booking.bookingDate)}
            </dd>
          </div>

          <div className="rounded-xl border border-[#1C2A06]/12 p-3.5 dark:border-[#C9F31D]/15">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-[#526633] dark:text-[#93A870]">
              <Clock className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
              Scheduled Time Slot
            </dt>
            <dd className="font-mono-tech mt-1 text-sm font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
              {booking.timeSlot}
            </dd>
          </div>
        </dl>

        <div className="rounded-xl border border-[#1C2A06]/12 p-3.5 dark:border-[#C9F31D]/15">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#526633] dark:text-[#93A870]">
            <FileText className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
            Additional Notes
          </p>
          <p className="mt-1 text-sm text-[#0B0B0B] dark:text-[#F6FFD9]">{booking.notes}</p>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[#0B0B0B] px-5 py-4 text-[#F6FFD9] dark:border dark:border-[#C9F31D]/30">
          <span className="text-sm font-semibold">Total Reservation Fee</span>
          <span className="text-xl font-extrabold text-[#C9F31D]">
            {formatCurrency(booking.price)}
          </span>
        </div>

        {/* Action Buttons Required by Specification */}
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <Link
            to="/history"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0B0B0B] px-5 py-3 text-sm font-bold text-[#C9F31D] transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>View Booking History</span>
          </Link>
          <button
            type="button"
            onClick={onBookAnother}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#1C2A06]/30 bg-[#F6FFD9]/70 px-5 py-3 text-sm font-bold text-[#0B0B0B] transition hover:bg-[#C9F31D]/40 dark:border-[#C9F31D]/30 dark:bg-[#1C2A06]/60 dark:text-[#F6FFD9] dark:hover:bg-[#1C2A06]"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Make Another Reservation</span>
          </button>
        </div>
      </div>
    </section>
  );
}
