// destination: src/features/roadmap/components/QuestNode.tsx (replaces the current file)
// what changes
//   - nodes are lit spheres (same light as the rest of the ui): completed = y (green), active = z (blue)
//   - active gets a static halo (outline, so the sphere box-shadow survives) instead of animate-pulse
//   - side quests are smaller diamonds instead of another color (indigo)
//   - locked nodes are sunken sockets
//   - icons move from react-icons/fi to lucide-react
"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Check, Compass, Lock, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import type { QuestNodeType } from "@/features/roadmap/api/firestore";

const statusLabel = {
  completed: "concluída",
  active: "em andamento",
  locked: "bloqueada",
} as const;

export const QuestNode = ({ data, selected }: NodeProps<QuestNodeType>) => {
  const isCompleted = data.status === "completed";
  const isActive = data.status === "active";
  const isLocked = data.status === "locked";
  const isSideQuest = data.questType === "side";

  const size = isSideQuest ? "size-11" : "size-[60px]";
  const iconSize = isSideQuest ? 16 : 24;

  return (
    <div
      className="group relative flex flex-col items-center gap-3"
      aria-label={`${data.label} — ${statusLabel[data.status]}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!size-2.5 !border-0 !bg-input opacity-0 transition-opacity duration-base group-hover:opacity-100"
      />

      <div
        className={cn(
          "relative flex items-center justify-center transition-[transform,box-shadow] duration-base ease-out",
          size,
          // side quests are diamonds; the icon is counter-rotated below
          isSideQuest && "rotate-45 rounded-[10px]",
          !isSideQuest && "rounded-full",
          isCompleted && "sphere text-[#04130c] [--sphere:var(--axis-y)]",
          isActive &&
            "sphere text-white [--sphere:var(--axis-z)] outline outline-[6px] outline-axis-z/20",
          isLocked && "socket cursor-not-allowed text-muted-foreground",
          selected ? "scale-110" : "hover:scale-105",
          // diamonds use the sphere shading with their own radius
          isSideQuest && !isLocked && "!rounded-[10px]",
        )}
      >
        <span className={cn("flex", isSideQuest && "-rotate-45")} aria-hidden="true">
          {isCompleted && <Check size={iconSize} strokeWidth={3} />}
          {isActive && !isSideQuest && <Star size={iconSize - 2} fill="currentColor" strokeWidth={0} />}
          {isActive && isSideQuest && <Compass size={iconSize} strokeWidth={2.5} />}
          {isLocked && <Lock size={isSideQuest ? 14 : 18} />}
        </span>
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

      <Handle
        type="source"
        position={Position.Bottom}
        className="!size-2.5 !border-0 !bg-input opacity-0 transition-opacity duration-base group-hover:opacity-100"
      />
    </div>
  );
};
