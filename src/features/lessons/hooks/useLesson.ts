import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { fetchLessonById, updateLesson } from '@/features/lessons/api/firestore';
import { Lesson } from '@/features/lessons/api/firestore';

export const useLesson = (lessonId: string) => {
    const [content, setContent] = useState<string | null>(null);
    const [lessonData, setLessonData] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const loadLesson = async () => {
            setLoading(true);
            try {
                const data = await fetchLessonById(lessonId);
                setLessonData(data as Lesson);
                setContent(data.content);
            } catch (error) {
                console.error('Erro ao carregar a lição:', error);
            } finally {
                setLoading(false);
            }
        };
        loadLesson();
    }, [lessonId]);

    // saves the lesson and tells the user how it went
    const save = async (updatedLesson: Lesson) => {
        try {
            await updateLesson(lessonId, updatedLesson);
            toast.success('Prática salva');
        } catch (error) {
            console.error('failed to save lesson:', error);
            toast.error('Não foi possível salvar a prática. Tente de novo.');
        }
    };

    return { content, save, lessonData, loading };


};
