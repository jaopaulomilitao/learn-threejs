// fields are flat: 4.5% fill + 1px line, focus = ring color + 0.5px inset ring.
import * as React from "react";

import { cn } from "@/lib/utils";

type InputProps = React.ComponentProps<"input"> & {
  // optional icon rendered inside the field, before the text
  startContent?: React.ReactNode;
  // optional element rendered after the text (e.g. show password button)
  endContent?: React.ReactNode;
};

function Input({ className, type, startContent, endContent, ...props }: InputProps) {
  return (
    <div
      data-slot="input-wrapper"
      className={cn(
        // min-w-0 lets the field shrink when it shares a row with a button
        "surface-field flex h-11 w-full min-w-0 items-center gap-2 rounded-lg px-3 text-sm",
        "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        "has-[[aria-invalid=true]]:border-destructive",
        className,
      )}
    >
      {startContent ? (
        <span className="flex shrink-0 text-muted-foreground [&_svg]:size-4" aria-hidden="true">
          {startContent}
        </span>
      ) : null}
      <input
        type={type}
        data-slot="input"
        className="h-full min-w-0 flex-1 bg-transparent text-foreground outline-hidden placeholder:text-muted-foreground"
        {...props}
      />
      {endContent}
    </div>
  );
}

export { Input };
