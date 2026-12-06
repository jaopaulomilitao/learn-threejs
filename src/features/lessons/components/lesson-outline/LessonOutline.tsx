"use client";

import { useLessonStore } from "@/features/lessons/store/useLessonStore";
import { cn } from "@/lib/utils";

type LessonOutlineProps = {
  topics: string[];
  className?: string;
};

// "nesta lição" rail: the lesson topics; the picked one is blue with a blue left border
const LessonOutline = ({ topics, className }: LessonOutlineProps) => {
  const activeTopic = useLessonStore((state) => state.activeTopic);
  const setActiveTopic = useLessonStore((state) => state.setActiveTopic);

  if (topics.length === 0) return null;

  return (
    <nav aria-labelledby="lesson-outline-title" className={className}>
      <h2
        id="lesson-outline-title"
        className="mb-3 font-mono text-xs font-normal tracking-normal text-muted-foreground"
      >
        nesta lição
      </h2>
      <ol className="flex flex-col border-l border-border">
        {topics.map((topic) => {
          const isActive = topic === activeTopic;
          return (
            <li key={topic}>
              <button
                type="button"
                onClick={() => setActiveTopic(topic)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px w-full border-l py-1.5 pl-3 text-left text-[13px] transition-colors duration-fast ease-out",
                  isActive
                    ? "border-axis-z text-axis-z-fg"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {topic}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default LessonOutline;
