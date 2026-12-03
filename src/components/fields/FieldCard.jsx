import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { getSportVisual } from '../../utils/fieldAssets';
import { formatCurrency } from '../../utils/formatters';
import SportBadge from './SportBadge';

export default function FieldCard({ field }) {
  const visual = getSportVisual(field.sportType);
  const paddedId = String(field.id).padStart(2, '0');

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#1C2A06]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1C2A06]/40 hover:shadow-xl dark:border-[#C9F31D]/15 dark:bg-[#13190C] dark:hover:border-[#C9F31D]/45">
      {/* Court Photography Header */}
      <div className="relative h-52 w-full overflow-hidden bg-[#1C2A06]">
        <img
          src={visual.imageUrl}
          alt={`${field.name} — ${visual.label} court`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <SportBadge sportType={field.sportType} />
          <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0B0B0B]/80 px-2.5 py-1 text-xs font-bold text-[#F6FFD9] backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-[#C9F31D] text-[#C9F31D]" aria-hidden="true" />
            {Number(field.rating).toFixed(1)}
          </span>
        </div>

        {/* Bottom Index Tag inside Image */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
          <span className="font-mono-tech text-[11px] font-medium tracking-widest text-[#F6FFD9]/85">
            COURT NO. {paddedId}
          </span>
          <span className="font-mono-tech rounded-md bg-[#1C2A06]/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#C9F31D]">
            AVAILABLE TODAY
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <h3 className="text-lg font-extrabold tracking-tight text-[#0B0B0B] transition-colors group-hover:text-[#1C2A06] dark:text-[#F6FFD9] dark:group-hover:text-[#C9F31D]">
            {field.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#526633] dark:text-[#93A870]">
            <MapPin className="h-4 w-4 shrink-0 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
            <span>{field.location}</span>
          </p>
          <p className="mt-2 text-xs text-[#526633]/90 dark:text-[#93A870]/90">
            {visual.surface}
          </p>
        </div>

        {/* Price & Booking Redirect Button */}
        <div className="flex items-center justify-between gap-3 border-t border-[#1C2A06]/10 pt-4 dark:border-[#C9F31D]/12">
          <div>
            <span className="font-mono-tech block text-[10px] font-semibold uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
              HOURLY RATE
            </span>
            <span className="text-base font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
              {formatCurrency(field.price)}
              <span className="text-xs font-medium text-[#526633] dark:text-[#93A870]"> / hr</span>
            </span>
          </div>

          <Link
            to={`/booking?fieldId=${encodeURIComponent(field.id)}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B0B0B] px-4 py-2.5 text-xs font-bold text-[#C9F31D] shadow-xs transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
          >
            <span>Book Court</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
