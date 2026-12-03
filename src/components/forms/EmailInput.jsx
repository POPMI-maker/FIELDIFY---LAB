import { useId } from 'react';
import { AlertCircle, Mail } from 'lucide-react';

export default function EmailInput({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder = 'athlete@example.com',
  error,
  hint,
  required = false,
  autoComplete = 'email',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-sm font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <Mail
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526633] dark:text-[#93A870]"
        />
        <input
          type="email"
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          spellCheck={false}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={[
            'min-h-12 w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-base text-[#0B0B0B] placeholder-[#526633]/60 transition dark:bg-[#13190C] dark:text-[#F6FFD9] dark:placeholder-[#93A870]/60',
            error
              ? 'border-red-600 ring-1 ring-red-600/30 dark:border-red-400 dark:ring-red-400/30'
              : 'border-[#1C2A06]/25 hover:border-[#1C2A06]/50 dark:border-[#C9F31D]/20 dark:hover:border-[#C9F31D]/45',
          ].join(' ')}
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
