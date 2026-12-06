// destination: src/components/ui/segmented-tabs.tsx (new)
// segmented tabs with a raised indicator that slides with a short spring.
// usage:
//   <SegmentedTabs value={tab} onValueChange={setTab}
//     items={[{ value: "teoria", label: "Teoria" }, { value: "codigo", label: "Código" }]} />
"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

type SegmentedTabsItem = { value: string; label: React.ReactNode };

type SegmentedTabsProps = {
  items: SegmentedTabsItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  "aria-label"?: string;
};

function SegmentedTabs({ items, value, onValueChange, className, ...props }: SegmentedTabsProps) {
  const index = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );
  const count = items.length;

  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange}>
      <TabsPrimitive.List
        aria-label={props["aria-label"]}
        className={cn(
          "surface-field relative grid rounded-full p-1",
          className,
        )}
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        {/* indicator: position comes from the active index, so no layout measuring is needed */}
        <span
          aria-hidden="true"
          className="surface-raise absolute bottom-1 top-1 rounded-full transition-[left] [transition-duration:260ms] ease-spring motion-reduce:transition-none"
          style={{
            width: `calc((100% - 8px) / ${count})`,
            left: `calc(4px + ${index} * (100% - 8px) / ${count})`,
          }}
        />
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.value}
            value={item.value}
            className={cn(
              "relative z-10 h-8 rounded-full px-3 text-[13px] font-medium outline-hidden",
              "text-muted-foreground transition-colors duration-base ease-out",
              "data-[state=active]:text-foreground",
              "focus-visible:ring-2 focus-visible:ring-ring",
            )}
          >
            {item.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
    </TabsPrimitive.Root>
  );
}

export { SegmentedTabs };
export type { SegmentedTabsItem };
