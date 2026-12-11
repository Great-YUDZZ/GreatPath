import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
  hint?: string;
  /** Elemen di dalam input, misalnya tombol lihat password. */
  trailing?: ReactNode;
}

/** Input dengan label, hint, pesan error, dan slot elemen tambahan. */
export function Input({
  label,
  error,
  hint,
  trailing,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="font-display text-sm font-bold text-text-primary"
        >
          {label}
        </label>
      ) : null}
      <div className="relative">
        <input
          id={inputId}
          className={cn(
            "h-11 w-full rounded-control border border-border-primary bg-charcoal px-3.5 text-sm text-text-primary",
            "placeholder:text-muted transition-colors outline-none",
            "hover:border-strong focus:border-cyan-bright",
            trailing && "pr-12",
            error && "border-danger focus:border-danger",
            className,
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-1.5 flex items-center">
            {trailing}
          </div>
        ) : null}
      </div>
      {hint && !error ? <p className="text-xs text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${inputId}-error`} className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
