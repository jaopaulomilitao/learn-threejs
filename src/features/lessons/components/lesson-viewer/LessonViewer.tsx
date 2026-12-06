"use client"

import { useEffect, useRef } from 'react';
import { useLesson } from '@/features/lessons/hooks/useLesson';
import { useLessonStore } from '@/features/lessons/store/useLessonStore';
import { Skeleton } from '@/components/ui/skeleton';
import Viewer from '@/components/layout/editor/Viewer';

type LessonViewProps = {
    lessonId: string;
};

// placeholder with the shape of a lesson: a title and three paragraphs
const LessonContentSkeleton = () => (
    <div className="flex flex-col gap-6" aria-hidden="true">
        <Skeleton className="h-9 w-2/3" />
        {[0, 1, 2].map((paragraph) => (
            <div key={paragraph} className="flex flex-col gap-2.5">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>
        ))}
    </div>
);

const LessonView = ({ lessonId }: LessonViewProps) => {
    const { content, loading } = useLesson(lessonId);

    // scopes the heading search to this viewer
    const viewerRef = useRef<HTMLDivElement>(null);

    // topic picked in the sidebar or in the "nesta lição" rail
    const activeTopic = useLessonStore((state) => state.activeTopic);

    // scrolls to the heading of the picked topic
    useEffect(() => {
        if (loading || !activeTopic || !viewerRef.current) return;

        const headings = viewerRef.current.querySelectorAll("h1, h2, h3");
        const targetElement = Array.from(headings).find(
            (h) => h.textContent?.trim() === activeTopic
        );

        if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [activeTopic, loading, content]);

    if (loading) {
        return <LessonContentSkeleton />;
    }

    return (
        // the key restarts the blur-to-focus entrance whenever the lesson changes
        <div key={lessonId} ref={viewerRef} className="w-full animate-focus-in">
            <Viewer content={content || ''} />
        </div>
    );
};

export default LessonView;
