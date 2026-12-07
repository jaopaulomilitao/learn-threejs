// destination: src/components/ui/status-chip.tsx (new)
// replaces the emoji banners in learn/page.tsx ("🛠️ Modo Edição", "👋 Modo Visitante").
// a quiet tinted chip in the header, with an optional action.
import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type StatusChipProps = {
  // axis drives the tint: x = prática, y = progresso, z = foco/informação
  tone?: "x" | "y" | "z" | "neutral";
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: { label: string; href: string };
  className?: string;
};

const toneClass: Record<NonNullable<StatusChipProps["tone"]>, string> = {
  x: "text-axis-x-fg",
  y: "text-axis-y-fg",
  z: "text-axis-z-fg",
  neutral: "text-muted-foreground",
};

function StatusChip({ tone = "neutral", icon, children, action, className }: StatusChipProps) {
  return (
    <div
      role="status"
      className={cn(
        "surface-tint inline-flex min-h-8 items-center gap-2 rounded-full px-3 py-1 text-[13px]",
        toneClass[tone],
        className,
      )}
    >
      {icon ? (
        <span aria-hidden="true" className="flex [&_svg]:size-3.5">
          {icon}
        </span>
      ) : null}
      <span className="text-foreground">{children}</span>
      {action ? (
        <Link
          href={action.href}
          className="font-medium underline-offset-4 hover:underline focus-visible:underline"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}

export { StatusChip };
