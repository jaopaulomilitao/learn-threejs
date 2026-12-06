// destination: src/components/ui/pixel-counter.tsx (new)
// pixel balance with rolling digits. each digit is a 0-9 column translated by -n em.
// the screen reader gets the plain number (sr-only text); the columns are hidden from it.
"use client";

import { cn } from "@/lib/utils";

type PixelCounterProps = {
  value: number;
  // minimum number of digits (pads with zeros so columns don't jump)
  minDigits?: number;
  className?: string;
};

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function PixelCounter({ value, minDigits = 1, className }: PixelCounterProps) {
  const safeValue = Math.max(0, Math.floor(value));
  const digits = String(safeValue).padStart(minDigits, "0").split("");
  const formatted = new Intl.NumberFormat("pt-BR").format(safeValue);

  return (
    <span
      className={cn("inline-flex items-baseline gap-1 font-mono tabular-nums", className)}
      aria-live="polite"
    >
      <span className="sr-only">{`${formatted} pixels`}</span>
      <span aria-hidden="true" className="inline-flex h-[1em] overflow-hidden leading-none">
        {digits.map((digit, position) => (
          <span
            // the key keeps the column for a given position, so it animates instead of remounting
            key={`${digits.length}-${position}`}
            className="flex flex-col transition-transform duration-700 motion-reduce:transition-none"
            style={{
              transform: `translateY(-${Number(digit)}em)`,
              transitionTimingFunction:
                "linear(0, 0.32 8%, 0.79 20%, 1.02 32%, 1.06 40%, 1.01 55%, 0.99 70%, 1)",
            }}
          >
            {DIGITS.map((d) => (
              <span key={d} className="h-[1em]">
                {d}
              </span>
            ))}
          </span>
        ))}
      </span>
      {/* the unit follows the digits but never drops below 10px, so it stays legible at text-sm */}
      <span aria-hidden="true" className="text-[length:max(0.45em,10px)] text-axis-y-fg">
        px
      </span>
    </span>
  );
}

export { PixelCounter };
