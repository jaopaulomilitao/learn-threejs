// destination: src/components/ui/button.tsx (replaces the current file)
// note: the current file uses tailwind v4-only variants (in-data-*, has-data-*, ring-3),
// which are ignored by tailwind 3.4. this version only uses v3 syntax.
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // label never scales on press: the plate (::before) does. see docs/identidade/03-elevacao.md
  "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium outline-none transition-colors duration-fast ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // main action of the screen — one per screen
        default: "surface-ink",
        // secondary actions
        secondary: "surface-raise text-secondary-foreground",
        // quiet action on top of cards
        outline: "surface-card text-card-foreground",
        // tertiary, toolbars, icon buttons
        ghost: "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        // run code / open sandbox / start practice — physical key, x axis (red)
        practice: "surface-practice key-push font-semibold",
        // destructive: always icon + verb ("Excluir prática"), never color alone
        destructive: "surface-tint text-destructive",
        link: "rounded-none text-axis-z-fg underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-[13px]",
        default: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-[15px]",
        icon: "size-10",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
