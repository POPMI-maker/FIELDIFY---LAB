import { useId, useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';

export default function PasswordInput({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  hint,
  required = false,
  autoComplete = 'current-password',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const [visible, setVisible] = useState(false);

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
        <Lock
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526633] dark:text-[#93A870]"
        />
        <input
          type={visible ? 'text' : 'password'}
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={[
            'min-h-12 w-full rounded-xl border bg-white py-2.5 pl-10 pr-12 text-base text-[#0B0B0B] placeholder-[#526633]/60 transition dark:bg-[#13190C] dark:text-[#F6FFD9] dark:placeholder-[#93A870]/60',
            error
              ? 'border-red-600 ring-1 ring-red-600/30 dark:border-red-400 dark:ring-red-400/30'
              : 'border-[#1C2A06]/25 hover:border-[#1C2A06]/50 dark:border-[#C9F31D]/20 dark:hover:border-[#C9F31D]/45',
          ].join(' ')}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-pressed={visible}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#526633] transition hover:bg-[#1C2A06]/10 hover:text-[#0B0B0B] dark:text-[#93A870] dark:hover:bg-[#C9F31D]/15 dark:hover:text-[#C9F31D]"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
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
