"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Eye, PencilRuler } from "lucide-react";
import { useLessonStore } from "@/features/lessons/store/useLessonStore";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { StatusChip } from "@/components/ui/status-chip";

export default function LearnEmptyPage() {
  const setSelectedLessonId = useLessonStore((state) => state.setSelectedLessonId);
  const lessons = useLessonStore((state) => state.lessons);
  const loadLessons = useLessonStore((state) => state.loadLessons);
  const { user, userData } = useAuthStore();
  const isEditable = userData?.role === 'admin';
  const isVisitor = !user;

  // the visitor shortcut points to the first visible lesson
  const firstLesson = lessons.find((lesson) => lesson.visible !== false && lesson.id);

  useEffect(() => {
      setSelectedLessonId(null);
  }, [setSelectedLessonId]);

  useEffect(() => {
      if (isVisitor && lessons.length === 0) loadLessons();
  }, [isVisitor, lessons.length, loadLessons]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 lg:px-12 lg:py-10">
      {(isEditable || isVisitor) && (
        <div className="flex flex-wrap gap-2">
          {isEditable && (
            <StatusChip tone="z" icon={<PencilRuler />}>
              Modo edição: arraste, oculte e crie práticas no menu lateral.
            </StatusChip>
          )}
          {isVisitor && (
            <StatusChip tone="neutral" icon={<Eye />} action={{ label: "Entrar", href: "/login" }}>
              Você está como visitante — o progresso não é salvo.
            </StatusChip>
          )}
        </div>
      )}

      <section className="flex min-h-[55vh] max-w-xl flex-col justify-center gap-4">
        <h1 className="text-3xl md:text-4xl">Escolha uma lição para começar</h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Cada lição junta teoria, exemplos de código e uma prática. Elas ficam no menu lateral, na ordem da disciplina.
        </p>
        {isVisitor && firstLesson && (
          <Button variant="practice" size="lg" asChild className="mt-2 self-start">
            <Link href={`/learn/${firstLesson.id}`}>
              Abrir a primeira lição
              <ArrowRight />
            </Link>
          </Button>
        )}
      </section>
    </div>
  );
}
