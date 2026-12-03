import { useId } from 'react';
import { AlertCircle } from 'lucide-react';

export default function CheckboxInput({
  id,
  name,
  label,
  description,
  checked,
  onChange,
  error,
  required = false,
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const descId = `${inputId}-desc`;

  const describedBy = [description ? descId : null, error ? errorId : null]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={[
          'flex items-start gap-3 rounded-xl border p-3.5 transition',
          checked
            ? 'border-[#1C2A06]/40 bg-[#C9F31D]/20 dark:border-[#C9F31D]/50 dark:bg-[#1C2A06]/60'
            : 'border-[#1C2A06]/20 bg-white dark:border-[#C9F31D]/20 dark:bg-[#13190C]',
          error ? 'border-red-600 dark:border-red-400' : '',
        ].join(' ')}
      >
        <input
          type="checkbox"
          id={inputId}
          name={name}
          checked={checked}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded"
        />
        <div className="flex flex-col gap-0.5">
          <label
            htmlFor={inputId}
            className="cursor-pointer text-sm font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]"
          >
            {label}
            {required && (
              <span className="ml-1 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true">
                *
              </span>
            )}
          </label>
          {description && (
            <p id={descId} className="text-xs text-[#526633] dark:text-[#93A870]">
              {description}
            </p>
          )}
        </div>
      </div>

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
