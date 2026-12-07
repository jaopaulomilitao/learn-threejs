import { create } from 'zustand';

// interface state only: the lesson data itself lives in the query cache (see api/queries.ts)
interface LessonState {
    activeTopic: string | null;
    setActiveTopic: (topic: string | null) => void;
    selectedLessonId: string | null;
    setSelectedLessonId: (id: string | null) => void;
}

export const useLessonStore = create<LessonState>((set) => ({
    activeTopic: null,
    selectedLessonId: null,

    // sets the active scroll topic
    setActiveTopic: (topic) => set({ activeTopic: topic }),

    // sets the currently selected lesson for the viewer
    setSelectedLessonId: (id) => set({ selectedLessonId: id }),
}));
