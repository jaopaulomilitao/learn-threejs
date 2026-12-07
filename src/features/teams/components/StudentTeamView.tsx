"use client";

import { Users } from "lucide-react";
import type { Team } from "../api/firestore";
import type { UserData } from "@/types/user";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { PixelCounter } from "@/components/ui/pixel-counter";
import { UserAvatar } from "@/components/ui/user-avatar";
import { cn } from "@/lib/utils";

interface StudentTeamViewProps {
    teams: Team[];
    students: UserData[];
}

export const StudentTeamView = ({ teams, students }: StudentTeamViewProps) => {
    const { userData } = useAuthStore();

    // early return if user data is missing
    if (!userData) return null;

    const myTeam = teams.find(t => t.id === userData.teamId);
    const myTeammates = students.filter(s => s.teamId === userData.teamId);

    if (!myTeam) {
        return (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border px-6 py-16 text-center">
                <Users aria-hidden="true" className="size-8 text-muted-foreground" />
                <h1 className="text-2xl">Você ainda não está em uma equipe</h1>
                <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                    O professor vai adicionar você. Os pixels da equipe aparecem aqui.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-10">
            <section className="surface-card flex flex-col gap-6 rounded-xl p-6 md:flex-row md:items-end md:justify-between md:p-8">
                <div className="flex flex-col gap-2">
                    <p className="font-mono text-xs text-muted-foreground">sua equipe</p>
                    <h1 className="text-4xl leading-[1.05]">{myTeam.name}</h1>
                </div>
                <div className="flex flex-col gap-1 md:items-end">
                    <PixelCounter value={myTeam.totalPixelsEarned} className="text-4xl" />
                    <span className="text-[13px] text-muted-foreground">pixels da equipe</span>
                </div>
            </section>

            <section aria-labelledby="team-members-title" className="flex flex-col gap-3">
                <h2 id="team-members-title" className="text-lg">
                    Membros <span className="font-mono text-sm font-normal text-muted-foreground">· {myTeammates.length}</span>
                </h2>
                <ul className="flex flex-col divide-y divide-border">
                    {myTeammates.map(member => {
                        const isMe = member.uid === userData.uid;
                        return (
                            <li
                                key={member.uid}
                                className={cn(
                                    "flex h-14 items-center justify-between gap-4 px-3",
                                    isMe && "surface-tint rounded-lg text-axis-z-fg",
                                )}
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <UserAvatar name={member.name} size="sm" />
                                    <span className="truncate text-sm font-medium text-foreground">{member.name}</span>
                                    {isMe && <span className="font-mono text-xs">você</span>}
                                </div>
                                <PixelCounter value={member.pixels} className="shrink-0 text-sm text-foreground" />
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
};
