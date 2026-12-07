"use client";

import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useStudentsQuery, useTeamsQuery } from "@/features/teams/api/queries";
import { AdminTeamView } from "@/features/teams/components/AdminTeamView";
import { StudentTeamView } from "@/features/teams/components/StudentTeamView";
import { LoadError } from "@/components/ui/load-error";
import { Skeleton } from "@/components/ui/skeleton";

const PAGE_CLASS = "mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 md:px-8 lg:py-12";

export default function TeamPage() {
    const { userData } = useAuthStore();
    // the skeleton shows only until the first load; later refetches run behind the page
    const teamsQuery = useTeamsQuery(Boolean(userData));
    const studentsQuery = useStudentsQuery(Boolean(userData));

    if (teamsQuery.isError || studentsQuery.isError) {
        return (
            <div className={PAGE_CLASS}>
                <LoadError
                    message="Não foi possível carregar as equipes."
                    onRetry={() => {
                        teamsQuery.refetch();
                        studentsQuery.refetch();
                    }}
                />
            </div>
        );
    }

    if (!userData || !teamsQuery.data || !studentsQuery.data) {
        return (
            <div className={PAGE_CLASS}>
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
    const teams = teamsQuery.data;
    const students = studentsQuery.data;

    return (
        <div className={PAGE_CLASS}>
            {/* students get the team name as the page title, inside their view */}
            {isAdmin && (
                <header className="flex flex-col gap-2">
                    <h1 className="text-4xl leading-[1.05]">Gestão de equipes</h1>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                        Crie equipes, organize os alunos e distribua pixels.
                    </p>
                </header>
            )}

            {isAdmin
                ? <AdminTeamView teams={teams} students={students} />
                : <StudentTeamView teams={teams} students={students} />}
        </div>
    );
}
