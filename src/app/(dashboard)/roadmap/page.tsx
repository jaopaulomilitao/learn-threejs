"use client";

import { useLayoutEffect, useMemo, type KeyboardEvent } from "react";
import { ReactFlow, Background, Controls, MiniMap } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CirclePlus, Minus, Save } from "lucide-react";
import { toast } from "sonner";

import { toWorkingCopy, useRoadmapStore } from "@/features/roadmap/store/useRoadmapStore";
import { QuestNode } from "@/features/roadmap/components/QuestNode";
import { QuestSheet } from "@/features/roadmap/components/QuestSheet";
import type { CustomNode } from "@/features/roadmap/api/firestore";
import { useRoadmapQuery, useSaveRoadmap } from "@/features/roadmap/api/queries";
import { DividerNode } from "@/features/roadmap/components/DividerNode";
import { questStatusLabel, roadmapAriaLabels } from "@/features/roadmap/utils/quest-labels";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { LoadError } from "@/components/ui/load-error";

const nodeTypes = {
    quest: QuestNode,
    divider: DividerNode,
};

// gives quests an accessible name and keeps dividers out of the tab order
const withA11y = (node: CustomNode): CustomNode =>
    node.type === 'quest'
        ? { ...node, ariaLabel: `${node.data.label}, ${questStatusLabel[node.data.status]}` }
        : { ...node, focusable: false };

export default function RoadmapPage() {
    const {
        nodes, edges, source, hydrate, reset,
        onNodesChange, onEdgesChange, onConnect, openQuestSheet,
        addNode
    } = useRoadmapStore();

    const { userData } = useAuthStore();
    const isAdmin = userData?.role === 'admin';
    const roadmapQuery = useRoadmapQuery({ editing: isAdmin });
    const saveRoadmap = useSaveRoadmap();

    // fills the working copy from the cache on open and whenever the stored roadmap changes,
    // before react flow measures the nodes; unsaved edits are dropped when the page closes, as before
    useLayoutEffect(() => {
        if (roadmapQuery.data) hydrate(roadmapQuery.data);
    }, [roadmapQuery.data, hydrate]);

    useLayoutEffect(() => reset, [reset]);

    // the store reaches this page one frame after it is filled; until then the map draws
    // straight from the cache, so a cached roadmap never shows the placeholder
    const firstFrame = source === null && roadmapQuery.data ? toWorkingCopy(roadmapQuery.data) : null;
    const shownNodes = firstFrame?.nodes ?? nodes;
    const shownEdges = firstFrame?.edges ?? edges;
    const flowNodes = useMemo(() => shownNodes.map(withA11y), [shownNodes]);

    const handleSaveLayout = () => {
        saveRoadmap.mutate(
            { nodes, edges },
            {
                onSuccess: () => toast.success("Roadmap salvo"),
                onError: (error) => {
                    console.error('failed to save roadmap:', error);
                    toast.error("Não foi possível salvar o roadmap. Tente de novo.");
                },
            },
        );
    };

    // react flow only selects a focused node on enter; this also opens its quest, like a click
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const id = (event.target as HTMLElement).closest<HTMLElement>('.react-flow__node')?.dataset.id;
        const node = nodes.find((candidate) => candidate.id === id);
        if (node?.type !== 'quest') return;
        // the sheet focuses its first button; without this the same key press would activate it
        event.preventDefault();
        openQuestSheet(node);
    };

    if (roadmapQuery.isError && !roadmapQuery.data) {
        return (
            <div className="flex h-[calc(100dvh-4rem)] items-center justify-center px-4 lg:h-dvh">
                <LoadError message="Não foi possível carregar o roadmap." onRetry={() => roadmapQuery.refetch()} />
            </div>
        );
    }

    // the map mounts only once filled, so react flow frames the quests on its first render
    if (source === null && !firstFrame) {
        return (
            // empty canvas (same dot grid as the map) while the roadmap loads
            <div
                role="status"
                className="flex h-[calc(100dvh-4rem)] items-center justify-center bg-background bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[24px_24px] font-mono text-xs text-muted-foreground lg:h-dvh"
            >
                carregando roadmap
            </div>
        );
    }

    return (
        // the mobile header takes the top 4rem
        <div className="relative h-[calc(100dvh-4rem)] w-full bg-background lg:h-dvh" onKeyDown={handleKeyDown}>
            <h1 className="sr-only">Roadmap</h1>

            {isAdmin && (
                <div
                    role="toolbar"
                    aria-label="Edição do mapa"
                    className="surface-card absolute left-1/2 top-4 z-10 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-1 rounded-full p-1.5"
                >
                    <Button variant="ghost" onClick={() => addNode('quest')}>
                        <CirclePlus /> Quest
                    </Button>
                    <Button variant="ghost" onClick={() => addNode('divider')}>
                        <Minus /> Módulo
                    </Button>
                    <Button onClick={handleSaveLayout} disabled={saveRoadmap.isPending}>
                        <Save /> {saveRoadmap.isPending ? "Salvando…" : "Salvar mapa"}
                    </Button>
                </div>
            )}

            <ReactFlow
                nodes={flowNodes}
                edges={shownEdges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                onNodeClick={(_, node) => openQuestSheet(node)}
                nodesDraggable={isAdmin}
                nodesConnectable={isAdmin}
                // edges only matter to whoever edits the map; readers tab straight to the quests
                edgesFocusable={isAdmin}
                elementsSelectable={true}
                ariaLabelConfig={roadmapAriaLabels}
                fitView
            >
                <Background color="var(--border)" gap={24} />
                {/* panels are absolute in the xyflow layer; surface-card sets relative, so absolute comes back as a utility */}
                <Controls showInteractive={false} className="surface-card absolute rounded-xl" />
                <MiniMap
                    nodeStrokeWidth={3}
                    zoomable
                    pannable
                    className="surface-card absolute hidden rounded-xl md:block [&_svg]:rounded-xl"
                />
            </ReactFlow>

            <QuestSheet />
        </div>
    );
}
