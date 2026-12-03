import { Calendar, Clock, MapPin, ShieldCheck, Star } from 'lucide-react';
import { getSportVisual } from '../../utils/fieldAssets';
import { formatCurrency, formatDisplayDate } from '../../utils/formatters';
import SportBadge from './SportBadge';

export default function FieldPreviewCard({ field, bookingDate, timeSlot }) {
  if (!field) {
    return (
      <div className="rounded-2xl border border-dashed border-[#1C2A06]/25 bg-white/70 p-6 text-center dark:border-[#C9F31D]/25 dark:bg-[#13190C]/70">
        <p className="font-mono-tech text-xs uppercase tracking-widest text-[#526633] dark:text-[#93A870]">
          NO COURT SELECTED
        </p>
        <p className="mt-2 text-sm text-[#0B0B0B] dark:text-[#F6FFD9]">
          Select a sports field from the list to inspect its live details, rating, and hourly pricing.
        </p>
      </div>
    );
  }

  const visual = getSportVisual(field.sportType);

  return (
    <aside
      aria-label="Selected field preview"
      className="overflow-hidden rounded-2xl border border-[#1C2A06]/20 bg-white shadow-md dark:border-[#C9F31D]/25 dark:bg-[#13190C]"
    >
      {/* Folder Paper 30 Inspired Header */}
      <div className="relative h-52 w-full overflow-hidden bg-[#0B0B0B]">
        <img
          src={visual.imageUrl}
          alt={`${field.name} preview`}
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <SportBadge sportType={field.sportType} size="md" />
          <span className="font-mono-tech inline-flex items-center gap-1 rounded-full bg-[#0B0B0B]/85 px-3 py-1 text-xs font-bold text-[#F6FFD9] ring-1 ring-white/15">
            <Star className="h-3.5 w-3.5 fill-[#C9F31D] text-[#C9F31D]" aria-hidden="true" />
            {Number(field.rating).toFixed(1)} / 5.0
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C9F31D]">
            SELECTED FACILITY PREVIEW
          </p>
          <h3 className="mt-0.5 text-xl font-extrabold text-[#F6FFD9]">{field.name}</h3>
        </div>
      </div>

      {/* Details Body */}
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3 border-b border-[#1C2A06]/10 pb-4 dark:border-[#C9F31D]/12">
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]">
              <MapPin className="h-4 w-4 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
              <span>{field.location}</span>
            </p>
            <p className="text-xs text-[#526633] dark:text-[#93A870]">{visual.surface}</p>
          </div>
          <div className="text-right">
            <span className="font-mono-tech block text-[10px] uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
              COURT FEE
            </span>
            <span className="text-lg font-extrabold text-[#1C2A06] dark:text-[#C9F31D]">
              {formatCurrency(field.price)}
            </span>
            <span className="block text-[11px] text-[#526633] dark:text-[#93A870]">per hour</span>
          </div>
        </div>

        {/* Live Reservation Snapshot */}
        <div className="rounded-xl bg-[#F6FFD9]/75 p-3.5 dark:bg-[#1C2A06]/55">
          <p className="font-mono-tech mb-2 text-[10px] font-bold uppercase tracking-widest text-[#1C2A06] dark:text-[#C9F31D]">
            RESERVATION SUMMARY
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#526633] dark:text-[#93A870]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Date
              </span>
              <span className="font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]">
                {bookingDate ? formatDisplayDate(bookingDate) : 'Choose a date'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#526633] dark:text-[#93A870]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Time Slot
              </span>
              <span className="font-mono-tech font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]">
                {timeSlot || 'Select a slot'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#1C2A06]/15 bg-[#0B0B0B] px-4 py-3 text-[#F6FFD9] dark:border-[#C9F31D]/30">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#F6FFD9]/80">
            Estimated Total
          </span>
          <span className="text-lg font-extrabold text-[#C9F31D]">
            {formatCurrency(field.price)}
          </span>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-[#526633] dark:text-[#93A870]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
          <span>Instant confirmation with digital court pass upon submission.</span>
        </p>
      </div>
    </aside>
  );
}
