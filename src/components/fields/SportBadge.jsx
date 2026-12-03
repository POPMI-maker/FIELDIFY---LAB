import { formatSportName } from '../../utils/formatters';

export default function SportBadge({ sportType, size = 'sm' }) {
  const label = formatSportName(sportType);
  const sizeClass =
    size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]';

  return (
    <span
      className={[
        'font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1C2A06]/20 bg-[#C9F31D] font-bold uppercase tracking-wider text-[#0B0B0B] shadow-xs',
        sizeClass,
      ].join(' ')}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#1C2A06]" aria-hidden="true" />
      {label}
    </span>
  );
}
