"use client";

import { ArrowRight, Check, Compass, ExternalLink, Lock, Star, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRoadmapStore } from "../store/useRoadmapStore";
import { useLessonStore } from "@/features/lessons/store/useLessonStore";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { QuestStatus, QuestType } from "../api/firestore";
import { questStatusLabel, questTypeLabel } from "../utils/quest-labels";

const FIELD_CLASS =
    "surface-field w-full rounded-lg px-3 text-sm text-foreground outline-hidden placeholder:text-muted-foreground";

// small version of the map node, so the sheet shows the same status the student clicked
const StatusSphere = ({ status, isSideQuest }: { status: QuestStatus; isSideQuest: boolean }) => (
    <span
        aria-hidden="true"
        className={cn(
            "flex size-8 shrink-0 items-center justify-center [&_svg]:size-4",
            status === "completed" && "sphere text-[color-mix(in_oklab,var(--axis-y),black_85%)] [--sphere:var(--axis-y)]",
            status === "active" && "sphere text-white [--sphere:var(--axis-z)]",
            status === "locked" && "socket text-muted-foreground",
        )}
    >
        {status === "completed" && <Check strokeWidth={3} />}
        {status === "active" && (isSideQuest ? <Compass strokeWidth={2.5} /> : <Star fill="currentColor" strokeWidth={0} />)}
        {status === "locked" && <Lock />}
    </span>
);

export const QuestSheet = () => {
    const router = useRouter();
    const { isSheetOpen, closeQuestSheet, selectedQuest, updateNode, deleteNode } = useRoadmapStore();
    const setSelectedLessonId = useLessonStore((state) => state.setSelectedLessonId);

    const { userData } = useAuthStore();
    const isAdmin = userData?.role === 'admin';

    if (!selectedQuest || selectedQuest.type !== 'quest') return null;

    const data = selectedQuest.data;
    const isLocked = data.status === 'locked';
    const isExternal = !!data.externalLink;
    const isSideQuest = data.questType === 'side';

    const handleStartQuest = () => {
        if (isExternal && data.externalLink) {
            window.open(data.externalLink as string, '_blank', 'noopener,noreferrer');
        } else if (data.lessonId) {
            setSelectedLessonId(data.lessonId as string);
            closeQuestSheet();
            router.push(`/learn/${data.lessonId}`);
        }
    };

    return (
        <Sheet open={isSheetOpen} onOpenChange={(open) => !open && closeQuestSheet()}>
            <SheetContent
                className="gap-0 overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-md"
                // the sheet opens from the map, not from a trigger: focus goes back to the quest node
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    document.querySelector<HTMLElement>(`.react-flow__node[data-id="${CSS.escape(selectedQuest.id)}"]`)?.focus();
                }}
            >
                <SheetHeader className="gap-3 p-6 pr-14">
                    <p className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground">
                        <StatusSphere status={data.status} isSideQuest={isSideQuest} />
                        {questTypeLabel[data.questType]} · {questStatusLabel[data.status]}
                    </p>
                    <SheetTitle className="font-display text-2xl font-semibold leading-tight tracking-tight">
                        {data.label}
                    </SheetTitle>
                    {/* admins edit the description below, so the header only shows it to readers */}
                    {isAdmin ? (
                        <SheetDescription className="sr-only">Edite a quest e salve o mapa para publicar.</SheetDescription>
                    ) : (
                        <SheetDescription className="text-base leading-relaxed">
                            {data.description || "Esta quest ainda não tem descrição."}
                        </SheetDescription>
                    )}
                </SheetHeader>

                {isAdmin ? (
                    <section aria-labelledby="quest-edit-title" className="surface-card mx-6 mb-6 flex flex-col gap-5 rounded-xl p-5">
                        <div className="flex flex-col gap-1">
                            <h3 id="quest-edit-title" className="text-sm font-semibold text-foreground">Edição</h3>
                            <p className="text-[13px] leading-relaxed text-muted-foreground">
                                As mudanças aparecem no mapa na hora e são publicadas em &ldquo;Salvar mapa&rdquo;.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="quest-label">Título</Label>
                            <Input
                                id="quest-label"
                                value={data.label}
                                onChange={(e) => updateNode(selectedQuest.id, { label: e.target.value })}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="quest-description">Descrição</Label>
                            <textarea
                                id="quest-description"
                                value={data.description}
                                onChange={(e) => updateNode(selectedQuest.id, { description: e.target.value })}
                                placeholder="Ex.: Monte cena, câmera e renderizador."
                                rows={3}
                                className={cn(FIELD_CLASS, "resize-y py-2.5 leading-relaxed")}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="quest-status">Status</Label>
                                <select
                                    id="quest-status"
                                    value={data.status}
                                    onChange={(e) => updateNode(selectedQuest.id, { status: e.target.value as QuestStatus })}
                                    className={cn(FIELD_CLASS, "h-11")}
                                >
                                    <option value="locked">Bloqueada</option>
                                    <option value="active">Em andamento</option>
                                    <option value="completed">Concluída</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="quest-type">Tipo</Label>
                                <select
                                    id="quest-type"
                                    value={data.questType}
                                    onChange={(e) => updateNode(selectedQuest.id, { questType: e.target.value as QuestType })}
                                    className={cn(FIELD_CLASS, "h-11")}
                                >
                                    <option value="main">Principal</option>
                                    <option value="side">Side quest</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="quest-lesson">ID da lição</Label>
                            <Input
                                id="quest-lesson"
                                value={data.lessonId || ''}
                                // sets external link to empty string instead of undefined
                                onChange={(e) => updateNode(selectedQuest.id, { lessonId: e.target.value, externalLink: "" })}
                                placeholder="Ex.: licao-01-cena"
                                className="font-mono"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="quest-link">Link externo</Label>
                            <Input
                                id="quest-link"
                                type="url"
                                value={data.externalLink || ''}
                                // sets lesson id to empty string instead of undefined
                                onChange={(e) => updateNode(selectedQuest.id, { externalLink: e.target.value, lessonId: "" })}
                                placeholder="https://…"
                            />
                            <p className="text-[13px] text-muted-foreground">Use a lição ou o link: preencher um apaga o outro.</p>
                        </div>

                        <Button
                            variant="destructive"
                            onClick={() => deleteNode(selectedQuest.id)}
                            className="self-start"
                        >
                            <Trash2 /> Excluir quest
                        </Button>
                    </section>
                ) : (
                    <div className="flex flex-col gap-3 px-6 pb-6">
                        {isLocked ? (
                            <Button variant="secondary" size="lg" disabled className="w-full">
                                <Lock /> Quest bloqueada
                            </Button>
                        ) : (
                            <Button variant="practice" size="lg" onClick={handleStartQuest} className="w-full">
                                Começar quest
                                {isExternal ? <ExternalLink /> : <ArrowRight />}
                                {isExternal && <span className="sr-only">(abre em nova aba)</span>}
                            </Button>
                        )}
                        {isLocked && (
                            <p className="text-center text-[13px] text-muted-foreground">
                                Conclua as quests anteriores para liberar esta.
                            </p>
                        )}
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
};
