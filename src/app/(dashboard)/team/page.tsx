"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useTeamStore } from "@/features/teams/store/useTeamStore";
import { AdminTeamView } from "@/features/teams/components/AdminTeamView";
import { StudentTeamView } from "@/features/teams/components/StudentTeamView";
import { Skeleton } from "@/components/ui/skeleton";

export default function TeamPage() {
    const { userData } = useAuthStore();
    const { loadData, isLoading } = useTeamStore();

    useEffect(() => {
        loadData();
    }, [loadData]);

    if (isLoading || !userData) {
        return (
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 md:px-8 lg:py-12">
                <Skeleton className="h-10 w-56" />
                <Skeleton className="h-32 w-full rounded-xl" />
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-14 w-full" />
                </div>
            </div>
        );
    }

    const isAdmin = userData.role === 'admin';

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 md:px-8 lg:py-12">
            {/* students get the team name as the page title, inside their view */}
            {isAdmin && (
                <header className="flex flex-col gap-2">
                    <h1 className="text-4xl leading-[1.05]">Gestão de equipes</h1>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                        Crie equipes, organize os alunos e distribua pixels.
                    </p>
                </header>
            )}

            {isAdmin ? <AdminTeamView /> : <StudentTeamView />}
        </div>
    );
}
