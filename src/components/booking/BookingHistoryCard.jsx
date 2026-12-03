import { Calendar, CheckCircle2, Clock, FileText, MapPin, Radio } from 'lucide-react';
import { formatCurrency, formatDisplayDate } from '../../utils/formatters';
import SportBadge from '../fields/SportBadge';

export default function BookingHistoryCard({ booking }) {
  const isActive = booking.status === 'active';

  return (
    <article className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1C2A06]/15 bg-white p-5 shadow-xs transition hover:border-[#1C2A06]/35 dark:border-[#C9F31D]/15 dark:bg-[#13190C] dark:hover:border-[#C9F31D]/40">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[#526633] dark:text-[#93A870]">
              #{booking.id}
            </span>
            <SportBadge sportType={booking.sportType} />
          </div>
          <h3 className="text-lg font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
            {booking.fieldName}
          </h3>
          <p className="flex items-center gap-1.5 text-sm font-medium text-[#526633] dark:text-[#93A870]">
            <MapPin className="h-4 w-4 shrink-0 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
            <span>{booking.location}</span>
          </p>
        </div>

        {/* Visual Status Indicator */}
        {isActive ? (
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1C2A06]/25 bg-[#C9F31D] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B0B0B]">
            <Radio className="h-3.5 w-3.5 animate-pulse text-[#1C2A06]" aria-hidden="true" />
            Active
          </span>
        ) : (
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1C2A06]/20 bg-[#1C2A06]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1C2A06] dark:border-[#F6FFD9]/20 dark:bg-[#F6FFD9]/10 dark:text-[#D4E4B5]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Completed
          </span>
        )}
      </div>

      {/* Schedule & Price Grid */}
      <div className="grid grid-cols-1 gap-3 rounded-xl bg-[#F6FFD9]/65 p-3.5 sm:grid-cols-3 dark:bg-[#1C2A06]/45">
        <div>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#526633] dark:text-[#93A870]">
            <Calendar className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
            Reservation Date
          </span>
          <p className="mt-0.5 text-sm font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
            {formatDisplayDate(booking.bookingDate)}
          </p>
        </div>

        <div>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#526633] dark:text-[#93A870]">
            <Clock className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
            Time Slot
          </span>
          <p className="font-mono-tech mt-0.5 text-sm font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
            {booking.timeSlot}
          </p>
        </div>

        <div>
          <span className="font-mono-tech block text-[11px] uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
            Court Fee
          </span>
          <p className="mt-0.5 text-sm font-extrabold text-[#1C2A06] dark:text-[#C9F31D]">
            {formatCurrency(booking.price)}
          </p>
        </div>
      </div>

      {/* Notes Section */}
      <div className="flex items-start gap-2 border-t border-[#1C2A06]/10 pt-3 text-xs dark:border-[#C9F31D]/12">
        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#526633] dark:text-[#93A870]" aria-hidden="true" />
        <div>
          <span className="font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]">Booking Notes: </span>
          <span className="text-[#526633] dark:text-[#D4E4B5]">
            {booking.notes || 'No special requests added.'}
          </span>
        </div>
      </div>
    </article>
  );
}
