// destination: src/components/ui/switch.tsx (new)
// "liquid thumb": the thumb is a pill as wide as travel + thumb, clipped with clip-path.
// switching animates the clip (the thumb stretches, then settles). hover grows it 5px.
"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group/switch peer inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-[3px] outline-hidden",
        "transition-colors duration-base ease-out",
        "data-[state=unchecked]:bg-input data-[state=checked]:bg-axis-z",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block h-[22px] w-[42px] rounded-full bg-white shadow-xs",
          "transition-[clip-path] [transition-duration:240ms] ease-out",
          // off: keep the left 22px
          "[clip-path:inset(0_20px_0_0_round_9999px)]",
          "group-hover/switch:[clip-path:inset(0_15px_0_0_round_9999px)]",
          // on: keep the right 22px
          "group-data-[state=checked]/switch:[clip-path:inset(0_0_0_20px_round_9999px)]",
          "group-data-[state=checked]/switch:group-hover/switch:[clip-path:inset(0_0_0_15px_round_9999px)]",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
