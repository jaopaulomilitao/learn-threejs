import { toast } from 'sonner';
import { Lesson } from '@/features/lessons/api/firestore';
import { useLessonQuery, useUpdateLesson } from '@/features/lessons/api/queries';

// reads one lesson from the shared cache and saves it, telling the user how it went
export const useLesson = (lessonId: string) => {
    const { data, isLoading } = useLessonQuery(lessonId);
    const updateLesson = useUpdateLesson();

    const save = async (updatedLesson: Partial<Lesson>) => {
        try {
            await updateLesson.mutateAsync({ id: lessonId, changes: updatedLesson });
            toast.success('Prática salva');
        } catch (error) {
            console.error('failed to save lesson:', error);
            toast.error('Não foi possível salvar a prática. Tente de novo.');
        }
    };

    return { content: data?.content ?? null, save, lessonData: data ?? null, loading: isLoading };
};
