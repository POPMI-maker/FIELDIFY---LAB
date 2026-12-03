import { useId } from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';

export default function SelectDropdown({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  options = [],
  placeholder = 'Select an option',
  includePlaceholder = true,
  error,
  hint,
  required = false,
  icon: Icon,
  hideLabel = false,
}) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const errorId = `${selectId}-error`;
  const hintId = `${selectId}-hint`;

  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={selectId}
        className={
          hideLabel
            ? 'sr-only'
            : 'text-sm font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]'
        }
      >
        {label}
        {required && !hideLabel && (
          <span className="ml-1 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526633] dark:text-[#93A870]"
          />
        )}
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={[
            'min-h-12 w-full appearance-none rounded-xl border bg-white py-2.5 pr-10 text-base font-medium text-[#0B0B0B] transition dark:bg-[#13190C] dark:text-[#F6FFD9]',
            Icon ? 'pl-10' : 'pl-4',
            error
              ? 'border-red-600 ring-1 ring-red-600/30 dark:border-red-400 dark:ring-red-400/30'
              : 'border-[#1C2A06]/25 hover:border-[#1C2A06]/50 dark:border-[#C9F31D]/20 dark:hover:border-[#C9F31D]/45',
          ].join(' ')}
        >
          {includePlaceholder && <option value="">{placeholder}</option>}
          {options.map((item) => {
            const optVal = typeof item === 'object' ? item.value : item;
            const optLabel = typeof item === 'object' ? item.label : item;
            const disabled = typeof item === 'object' ? Boolean(item.disabled) : false;
            return (
              <option key={optVal} value={optVal} disabled={disabled}>
                {optLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526633] dark:text-[#93A870]"
        />
      </div>

      {hint && !error && (
        <p id={hintId} className="text-xs text-[#526633] dark:text-[#93A870]">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-400"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
