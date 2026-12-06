"use client";

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { ReactFlow, Background, Controls, MiniMap } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CirclePlus, Minus, Save } from "lucide-react";
import { toast } from "sonner";

import { useRoadmapStore } from "@/features/roadmap/store/useRoadmapStore";
import { QuestNode } from "@/features/roadmap/components/QuestNode";
import { QuestSheet } from "@/features/roadmap/components/QuestSheet";
import { saveRoadmap, type CustomNode } from "@/features/roadmap/api/firestore";
import { DividerNode } from "@/features/roadmap/components/DividerNode";
import { questStatusLabel, roadmapAriaLabels } from "@/features/roadmap/utils/quest-labels";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { Button } from "@/components/ui/button";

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
        nodes, edges, isLoading, loadRoadmap,
        onNodesChange, onEdgesChange, onConnect, openQuestSheet,
        addNode
    } = useRoadmapStore();

    const { userData } = useAuthStore();
    const isAdmin = userData?.role === 'admin';
    const [isSaving, setIsSaving] = useState(false);

    const flowNodes = useMemo(() => nodes.map(withA11y), [nodes]);

    useEffect(() => {
        loadRoadmap();
    }, [loadRoadmap]);

    const handleSaveLayout = async () => {
        setIsSaving(true);
        try {
            await saveRoadmap(nodes, edges);
            toast.success("Roadmap salvo");
        } catch (error) {
            console.error('failed to save roadmap:', error);
            toast.error("Não foi possível salvar o roadmap. Tente de novo.");
        } finally {
            setIsSaving(false);
        }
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

    if (isLoading) {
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
                    <Button onClick={handleSaveLayout} disabled={isSaving}>
                        <Save /> {isSaving ? "Salvando…" : "Salvar mapa"}
                    </Button>
                </div>
            )}

            <ReactFlow
                nodes={flowNodes}
                edges={edges}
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
