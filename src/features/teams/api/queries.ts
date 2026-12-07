import { useMutation, useQuery, useQueryClient, type MutationFunction } from "@tanstack/react-query";
import type { UserData } from "@/types/user";
import {
  awardPixelsToTeam,
  createTeam,
  deleteTeam,
  fetchStudents,
  fetchTeams,
  updateStudentTeam,
  type Team,
} from "./firestore";

// cache keys: the teams and the students, both under "teams"
export const teamKeys = {
  all: ["teams"] as const,
  list: () => [...teamKeys.all, "list"] as const,
  students: () => [...teamKeys.all, "students"] as const,
};

// fetches every team; waits for a signed-in user, since the rules need one
export const useTeamsQuery = (enabled: boolean) =>
  useQuery({ queryKey: teamKeys.list(), queryFn: fetchTeams, enabled });

// fetches every student, with their team and pixels
export const useStudentsQuery = (enabled: boolean) =>
  useQuery({ queryKey: teamKeys.students(), queryFn: fetchStudents, enabled });

type TeamCache = { teams: Team[]; students: UserData[] };

// applies a change to the cached teams and students right away, rolls it back if the
// write fails and refetches both once the write settles
const useOptimisticTeamMutation = <TVariables>(
  mutationFn: MutationFunction<void, TVariables>,
  apply: (cache: TeamCache, variables: TVariables) => Partial<TeamCache>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: teamKeys.all });
      const previous = {
        teams: queryClient.getQueryData<Team[]>(teamKeys.list()),
        students: queryClient.getQueryData<UserData[]>(teamKeys.students()),
      };
      const next = apply({ teams: previous.teams ?? [], students: previous.students ?? [] }, variables);
      if (previous.teams && next.teams) queryClient.setQueryData(teamKeys.list(), next.teams);
      if (previous.students && next.students) queryClient.setQueryData(teamKeys.students(), next.students);
      return previous;
    },
    onError: (_error, _variables, previous) => {
      if (previous?.teams) queryClient.setQueryData(teamKeys.list(), previous.teams);
      if (previous?.students) queryClient.setQueryData(teamKeys.students(), previous.students);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: teamKeys.all }),
  });
};

// creates a team; it joins the list once firestore gives it an id
export const useCreateTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => createTeam(name),
    onSuccess: (id, name) =>
      queryClient.setQueryData<Team[]>(teamKeys.list(), (teams) =>
        teams ? [...teams, { id, name, totalPixelsEarned: 0 }] : teams,
      ),
    onSettled: () => queryClient.invalidateQueries({ queryKey: teamKeys.list() }),
  });
};

// deletes a team; its members are left without a team
export const useDeleteTeam = () =>
  useOptimisticTeamMutation<string>(
    (teamId) => deleteTeam(teamId),
    ({ teams, students }, teamId) => ({
      teams: teams.filter((team) => team.id !== teamId),
      students: students.map((student) => (student.teamId === teamId ? { ...student, teamId: null } : student)),
    }),
  );

// moves a student into a team, or out of any team with null
export const useAssignStudent = () =>
  useOptimisticTeamMutation<{ userId: string; teamId: string | null }>(
    ({ userId, teamId }) => updateStudentTeam(userId, teamId),
    ({ students }, { userId, teamId }) => ({
      students: students.map((student) => (student.uid === userId ? { ...student, teamId } : student)),
    }),
  );

// adds pixels (or removes, with a negative amount) to a team and to each of its members
export const useAwardPixels = () =>
  useOptimisticTeamMutation<{ teamId: string; amount: number }>(
    ({ teamId, amount }) => awardPixelsToTeam(teamId, amount),
    ({ teams, students }, { teamId, amount }) => ({
      teams: teams.map((team) =>
        team.id === teamId ? { ...team, totalPixelsEarned: team.totalPixelsEarned + amount } : team,
      ),
      students: students.map((student) =>
        student.teamId === teamId ? { ...student, pixels: student.pixels + amount } : student,
      ),
    }),
  );
