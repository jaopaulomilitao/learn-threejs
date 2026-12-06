"use client";

// quest node: lit spheres (completed = y, active = z), sunken socket when locked, diamond for side quests.
// based on docs/base/features/roadmap/components/QuestNode.tsx
import { useState } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Check, Compass, Lock, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import type { QuestNodeType, QuestStatus } from "@/features/roadmap/api/firestore";

const HANDLE_CLASS =
  "size-2.5 border-0 bg-input opacity-0 transition-opacity duration-base ease-out group-hover:opacity-100";

// the three axes leave the node in different directions (05-movimento #5)
const RGB_SPLIT = [
  ["var(--axis-x)", "-10px", "-6px"],
  ["var(--axis-y)", "10px", "-6px"],
  ["var(--axis-z)", "0px", "10px"],
] as const;

// plays the rgb split each time the quest becomes completed while the map is open
const useCompletionBurst = (status: QuestStatus) => {
  const [previousStatus, setPreviousStatus] = useState(status);
  const [burst, setBurst] = useState(0);

  if (status !== previousStatus) {
    setPreviousStatus(status);
    if (status === "completed") setBurst((count) => count + 1);
  }

  return burst;
};

export const QuestNode = ({ data, selected }: NodeProps<QuestNodeType>) => {
  const isCompleted = data.status === "completed";
  const isActive = data.status === "active";
  const isLocked = data.status === "locked";
  const isSideQuest = data.questType === "side";
  const burst = useCompletionBurst(data.status);

  const iconSize = isSideQuest ? 16 : 24;

  return (
    <div className="group relative flex flex-col items-center gap-3">
      <Handle type="target" position={Position.Top} className={HANDLE_CLASS} />

      <div
        className={cn(
          "relative flex items-center justify-center transition-[scale] duration-base ease-out",
          isSideQuest ? "size-11 rotate-45" : "size-[60px]",
          isCompleted && "sphere text-[color-mix(in_oklab,var(--axis-y),black_85%)] [--sphere:var(--axis-y)]",
          isActive && "sphere text-white outline-6 outline-axis-z/20 [--sphere:var(--axis-z)]",
          isLocked && "socket cursor-not-allowed text-muted-foreground",
          selected ? "scale-110" : "hover:scale-105",
          // diamonds keep the sphere shading with their own radius (utilities beat .sphere and .socket)
          isSideQuest && "rounded-lg",
        )}
      >
        <span className={cn("flex", isSideQuest && "-rotate-45")} aria-hidden="true">
          {isCompleted && <Check size={iconSize} strokeWidth={3} />}
          {isActive && !isSideQuest && <Star size={iconSize - 2} fill="currentColor" strokeWidth={0} />}
          {isActive && isSideQuest && <Compass size={iconSize} strokeWidth={2.5} />}
          {isLocked && <Lock size={isSideQuest ? 14 : 18} />}
        </span>

        {burst > 0 && (
          <span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0">
            {RGB_SPLIT.map(([color, dx, dy]) => (
              <span
                key={color}
                className="absolute inset-0 rounded-full mix-blend-screen motion-reduce:hidden"
                style={{
                  background: color,
                  ["--dx" as string]: dx,
                  ["--dy" as string]: dy,
                  animation: "rgb-split 650ms var(--ease-out) forwards",
                }}
              />
            ))}
          </span>
        )}
      </div>

      <span
        className={cn(
          "pointer-events-none max-w-40 text-center text-xs font-medium leading-tight",
          isActive && "text-foreground",
          isCompleted && "text-foreground/80",
          isLocked && "text-muted-foreground",
        )}
      >
        {data.label}
      </span>

      <Handle type="source" position={Position.Bottom} className={HANDLE_CLASS} />
    </div>
  );
};
