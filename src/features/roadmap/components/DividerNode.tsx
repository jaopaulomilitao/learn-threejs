"use client";

import type { NodeProps } from "@xyflow/react";
import type { DividerNodeType } from "../api/firestore";

// module divider: a dashed line with a quiet lowercase label
export const DividerNode = ({ data }: NodeProps<DividerNodeType>) => {
    return (
        <div className="pointer-events-none flex h-10 w-[800px] items-center justify-center">
            <div aria-hidden="true" className="absolute w-full border-t border-dashed border-border" />
            <span className="relative bg-background px-3 font-mono text-xs lowercase text-muted-foreground">
                {data.label}
            </span>
        </div>
    );
};
