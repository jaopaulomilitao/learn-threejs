"use client";

import { useState } from "react";
import { Plus, Search, Trash2, UserMinus } from "lucide-react";
import { toast } from "sonner";
import { useAssignStudent, useAwardPixels, useCreateTeam, useDeleteTeam } from "../api/queries";
import type { Team } from "../api/firestore";
import type { UserData } from "@/types/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PixelCounter } from "@/components/ui/pixel-counter";
import { UserAvatar } from "@/components/ui/user-avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

const SELECT_CLASS =
    "surface-field h-11 w-full rounded-lg px-3 text-sm text-foreground outline-hidden disabled:cursor-not-allowed disabled:opacity-50";

// the action waiting for confirmation in the card dialog
type PendingAction = { kind: "award"; amount: number } | { kind: "delete" };

interface TeamCardProps {
    team: Team;
    members: UserData[];
    unassignedStudents: UserData[];
}

const TeamCard = ({ team, members, unassignedStudents }: TeamCardProps) => {
    const [amountStr, setAmountStr] = useState("");
    const [pending, setPending] = useState<PendingAction | null>(null);
    const deleteTeam = useDeleteTeam();
    const awardPixels = useAwardPixels();
    const assignStudent = useAssignStudent();
    const isWorking = deleteTeam.isPending || awardPixels.isPending;

    const amountId = `team-${team.id}-amount`;
    const addMemberId = `team-${team.id}-add`;

    // asks for confirmation before changing the pixels of every member
    const handleAwardSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const amount = parseInt(amountStr);
        if (isNaN(amount) || amount === 0) return;
        setPending({ kind: "award", amount });
    };

    const confirmPending = async () => {
        if (!pending) return;
        try {
            if (pending.kind === "award") {
                await awardPixels.mutateAsync({ teamId: team.id, amount: pending.amount });
                toast.success(pending.amount > 0 ? "Pixels adicionados" : "Pixels removidos");
                setAmountStr("");
            } else {
                await deleteTeam.mutateAsync(team.id);
                toast.success("Equipe excluída");
            }
            setPending(null);
        } catch (error) {
            console.error("failed to update team:", error);
            toast.error("Não foi possível atualizar a equipe. Tente de novo.");
        }
    };

    // moves a student in or out of this team; the list changes before firestore answers
    const moveStudent = (userId: string, teamId: string | null) =>
        assignStudent.mutate(
            { userId, teamId },
            {
                onSuccess: () => teamId && toast.success("Aluno adicionado à equipe"),
                onError: (error) => {
                    console.error("failed to assign student:", error);
                    toast.error(teamId
                        ? "Não foi possível adicionar o aluno. Tente de novo."
                        : "Não foi possível tirar o aluno da equipe. Tente de novo.");
                },
            },
        );

    const dialogCopy = pending?.kind === "award"
        ? {
            title: pending.amount > 0
                ? `Adicionar ${pending.amount} pixels à ${team.name}?`
                : `Remover ${Math.abs(pending.amount)} pixels da ${team.name}?`,
            description: "Cada membro da equipe recebe a mesma alteração.",
            action: pending.amount > 0 ? "Adicionar pixels" : "Remover pixels",
        }
        : {
            title: `Excluir “${team.name}”?`,
            description: "A equipe sai da lista e os alunos ficam sem equipe. Os pixels de cada aluno não mudam.",
            action: "Excluir equipe",
        };

    return (
        <section aria-labelledby={`team-${team.id}-name`} className="surface-card flex flex-col gap-6 rounded-xl p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                    <h2 id={`team-${team.id}-name`} className="truncate">{team.name}</h2>
                    <p className="flex items-baseline gap-2 text-[13px] text-muted-foreground">
                        <PixelCounter value={team.totalPixelsEarned} className="text-sm text-foreground" />
                        pixels da equipe
                    </p>
                </div>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Excluir a equipe ${team.name}`}
                    onClick={() => setPending({ kind: "delete" })}
                    className="hover:text-destructive"
                >
                    <Trash2 />
                </Button>
            </div>

            <form onSubmit={handleAwardSubmit} className="flex flex-col gap-2">
                <Label htmlFor={amountId}>Dar pixels à equipe</Label>
                <div className="flex gap-2">
                    <Input
                        id={amountId}
                        type="number"
                        inputMode="numeric"
                        placeholder="Ex.: 50"
                        value={amountStr}
                        onChange={(e) => setAmountStr(e.target.value)}
                        aria-describedby={`${amountId}-hint`}
                        className="font-mono"
                    />
                    <Button type="submit" variant="secondary" className="h-11" disabled={!amountStr}>
                        Aplicar
                    </Button>
                </div>
                <p id={`${amountId}-hint`} className="text-[13px] text-muted-foreground">
                    Use um número negativo para remover pixels.
                </p>
            </form>

            <div className="flex flex-col gap-2">
                <h3 className="text-sm">
                    Membros <span className="font-mono font-normal text-muted-foreground">· {members.length}</span>
                </h3>
                {members.length > 0 ? (
                    <ul className="custom-scrollbar flex max-h-58 flex-col divide-y divide-border">
                        {members.map((member) => (
                            <li key={member.uid} className="flex h-14 shrink-0 items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                    <UserAvatar name={member.name} size="sm" />
                                    <span className="truncate text-sm font-medium">{member.name}</span>
                                </div>
                                <div className="flex shrink-0 items-center gap-1">
                                    <PixelCounter value={member.pixels} className="text-sm" />
                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label={`Remover ${member.name} da equipe`}
                                        title="Remover da equipe"
                                        onClick={() => moveStudent(member.uid, null)}
                                    >
                                        <UserMinus />
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="py-2 text-sm text-muted-foreground">Nenhum aluno nesta equipe.</p>
                )}
            </div>

            <div className="flex flex-col gap-2 border-t border-border pt-5">
                <Label htmlFor={addMemberId}>Adicionar aluno</Label>
                <select
                    id={addMemberId}
                    defaultValue=""
                    disabled={unassignedStudents.length === 0}
                    onChange={(e) => {
                        if (e.target.value) {
                            moveStudent(e.target.value, team.id);
                            e.target.value = "";
                        }
                    }}
                    className={SELECT_CLASS}
                >
                    <option value="" disabled>
                        {unassignedStudents.length > 0 ? "Escolha um aluno sem equipe" : "Todos os alunos já têm equipe"}
                    </option>
                    {unassignedStudents.map((student) => (
                        <option key={student.uid} value={student.uid}>{student.name}</option>
                    ))}
                </select>
            </div>

            <Dialog open={pending !== null} onOpenChange={(open) => !open && !isWorking && setPending(null)}>
                <DialogContent className="surface-card rounded-xl border-0">
                    <DialogHeader>
                        <DialogTitle>{dialogCopy.title}</DialogTitle>
                        <DialogDescription>{dialogCopy.description}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setPending(null)} disabled={isWorking}>Cancelar</Button>
                        <Button
                            variant={pending?.kind === "delete" ? "destructive" : "default"}
                            onClick={confirmPending}
                            disabled={isWorking}
                        >
                            {pending?.kind === "delete" && <Trash2 />}
                            {dialogCopy.action}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </section>
    );
};

interface AdminTeamViewProps {
    teams: Team[];
    students: UserData[];
}

export const AdminTeamView = ({ teams, students }: AdminTeamViewProps) => {
    const createTeam = useCreateTeam();
    const [newTeamName, setNewTeamName] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleCreateTeam = async (e: React.FormEvent) => {
        e.preventDefault();
        const name = newTeamName.trim();
        if (!name) return;
        try {
            await createTeam.mutateAsync(name);
            toast.success(`Equipe ${name} criada`);
            setNewTeamName("");
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error("failed to create team:", error);
            toast.error("Não foi possível criar a equipe. Tente de novo.");
        }
    };

    // filters teams based on search input (team name or member name)
    const filteredTeams = teams.filter(team => {
        const matchTeamName = team.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchMemberName = students
            .filter(s => s.teamId === team.id)
            .some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

        return matchTeamName || matchMemberName;
    });

    const unassignedStudents = students.filter(s => !s.teamId);

    return (
        <div className="flex flex-col gap-6">
            {/* search and create */}
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="flex w-full flex-col gap-2 md:max-w-sm">
                    <Label htmlFor="team-search">Buscar</Label>
                    <Input
                        id="team-search"
                        type="search"
                        placeholder="Equipe ou aluno"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        startContent={<Search />}
                    />
                </div>

                <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                    <DialogTrigger asChild>
                        <Button size="lg" className="w-full md:w-auto">
                            <Plus /> Nova equipe
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="surface-card rounded-xl border-0 sm:max-w-md">
                        <form onSubmit={handleCreateTeam} className="flex flex-col gap-6">
                            <DialogHeader>
                                <DialogTitle>Nova equipe</DialogTitle>
                                <DialogDescription>Depois de criar, adicione os alunos pelo card da equipe.</DialogDescription>
                            </DialogHeader>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="new-team-name">Nome da equipe</Label>
                                <Input
                                    id="new-team-name"
                                    placeholder="Ex.: Vértices"
                                    value={newTeamName}
                                    onChange={(e) => setNewTeamName(e.target.value)}
                                    autoFocus
                                />
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="ghost">Cancelar</Button>
                                </DialogClose>
                                <Button type="submit" disabled={!newTeamName.trim() || createTeam.isPending}>
                                    {createTeam.isPending ? "Criando…" : "Criar equipe"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {filteredTeams.map((team) => (
                    <TeamCard
                        key={team.id}
                        team={team}
                        members={students.filter((s) => s.teamId === team.id)}
                        unassignedStudents={unassignedStudents}
                    />
                ))}

                {filteredTeams.length === 0 && (
                    <p className="py-10 text-center text-sm text-muted-foreground lg:col-span-2">
                        {teams.length === 0 ? "Nenhuma equipe ainda. Crie a primeira em “Nova equipe”." : "Nenhuma equipe encontrada."}
                    </p>
                )}
            </div>
        </div>
    );
};
