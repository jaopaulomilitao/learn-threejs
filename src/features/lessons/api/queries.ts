import { useMutation, useQuery, useQueryClient, type MutationFunction } from "@tanstack/react-query";
import {
  addLesson,
  deleteLesson,
  fetchLessonById,
  fetchLessons,
  updateLesson,
  updateLessonsBatch,
  type Lesson,
} from "./firestore";

// the list row the sidebar, /learn and the landing read (no content)
export type LessonSummary = Awaited<ReturnType<typeof fetchLessons>>[number];

// cache keys: one list and one entry per lesson, all under "lessons"
export const lessonKeys = {
  all: ["lessons"] as const,
  list: () => [...lessonKeys.all, "list"] as const,
  detail: (id: string) => [...lessonKeys.all, "detail", id] as const,
};

// fetches the ordered lesson list
export const useLessonsQuery = () =>
  useQuery({ queryKey: lessonKeys.list(), queryFn: fetchLessons });

// fetches one full lesson; a missing lesson is not retried
export const useLessonQuery = (id: string) =>
  useQuery({
    queryKey: lessonKeys.detail(id),
    queryFn: async () => (await fetchLessonById(id)) as Lesson,
    enabled: Boolean(id),
    retry: (failureCount, error) => error.message !== "lesson not found" && failureCount < 2,
  });

// applies a change to the cached list right away, rolls it back if the write fails
// and refetches the list once the write settles; onSuccess updates other cache entries
const useOptimisticListMutation = <TVariables>(
  mutationFn: MutationFunction<void, TVariables>,
  applyToList: (list: LessonSummary[], variables: TVariables) => LessonSummary[],
  onSuccess?: (variables: TVariables) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: lessonKeys.list() });
      const previous = queryClient.getQueryData<LessonSummary[]>(lessonKeys.list());
      if (previous) queryClient.setQueryData(lessonKeys.list(), applyToList(previous, variables));
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) queryClient.setQueryData(lessonKeys.list(), context.previous);
    },
    onSuccess: (_data, variables) => onSuccess?.(variables),
    onSettled: () => queryClient.invalidateQueries({ queryKey: lessonKeys.list() }),
  });
};

type LessonUpdate = { id: string; changes: Partial<Lesson> };

// saves lesson fields; the list shows the new title, color and topics at once,
// and the cached lesson keeps what was saved, so coming back to it shows the new version
export const useUpdateLesson = () => {
  const queryClient = useQueryClient();

  return useOptimisticListMutation<LessonUpdate>(
    ({ id, changes }) => updateLesson(id, changes),
    (list, { id, changes }) => list.map((lesson) => (lesson.id === id ? { ...lesson, ...changes } : lesson)),
    ({ id, changes }) =>
      queryClient.setQueryData<Lesson>(lessonKeys.detail(id), (current) => (current ? { ...current, ...changes } : current)),
  );
};

// shows or hides a lesson for students
export const useSetLessonVisibility = () =>
  useOptimisticListMutation<{ id: string; visible: boolean }>(
    ({ id, visible }) => updateLesson(id, { visible }),
    (list, { id, visible }) => list.map((lesson) => (lesson.id === id ? { ...lesson, visible } : lesson)),
  );

// saves a new order; receives the list already in the new order
export const useReorderLessons = () =>
  useOptimisticListMutation<LessonSummary[]>(
    (ordered) => updateLessonsBatch(ordered.map((lesson, index) => ({ id: lesson.id, orderIndex: index }))),
    (_list, ordered) => ordered.map((lesson, index) => ({ ...lesson, orderIndex: index })),
  );

// deletes a lesson and drops its cached content
export const useDeleteLesson = () => {
  const queryClient = useQueryClient();

  return useOptimisticListMutation<string>(
    (id) => deleteLesson(id),
    (list, id) => list.filter((lesson) => lesson.id !== id),
    (id) => queryClient.removeQueries({ queryKey: lessonKeys.detail(id) }),
  );
};

// creates a lesson at the end of the list
export const useAddLesson = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (lesson: Lesson) => addLesson(lesson, null),
    onSettled: () => queryClient.invalidateQueries({ queryKey: lessonKeys.list() }),
  });
};
