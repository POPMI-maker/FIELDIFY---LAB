import { useId } from 'react';
import { AlertCircle } from 'lucide-react';

export default function RadioGroup({
  name,
  label,
  options = [],
  value,
  onChange,
  error,
  required = false,
}) {
  const groupId = useId();
  const errorId = `${groupId}-error`;

  return (
    <fieldset
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
      className="flex flex-col gap-2"
    >
      <legend className="mb-1 text-sm font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]">
        {label}
        {required && (
          <span className="ml-1 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true">
            *
          </span>
        )}
      </legend>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {options.map((option, index) => {
          const optionId = `${groupId}-opt-${index}`;
          const isChecked = value === option.value;
          return (
            <div
              key={option.value}
              className={[
                'flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition',
                isChecked
                  ? 'border-[#1C2A06] bg-[#C9F31D]/35 ring-1 ring-[#1C2A06]/25 dark:border-[#C9F31D] dark:bg-[#1C2A06] dark:ring-[#C9F31D]/40'
                  : 'border-[#1C2A06]/20 bg-white hover:border-[#1C2A06]/45 dark:border-[#C9F31D]/20 dark:bg-[#13190C] dark:hover:border-[#C9F31D]/45',
              ].join(' ')}
            >
              <input
                type="radio"
                id={optionId}
                name={name}
                value={option.value}
                checked={isChecked}
                onChange={onChange}
                className="h-4 w-4 shrink-0 cursor-pointer"
              />
              <label
                htmlFor={optionId}
                className="flex-1 cursor-pointer text-sm font-medium text-[#0B0B0B] dark:text-[#F6FFD9]"
              >
                {option.label}
              </label>
            </div>
          );
        })}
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
    </fieldset>
  );
}
