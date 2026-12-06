"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ImagePlus, Save } from "lucide-react";
import { toast } from "sonner";

import { useLesson } from "@/features/lessons/hooks/useLesson";
import { useLessonStore } from "@/features/lessons/store/useLessonStore";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { uploadImage } from "@/features/lessons/api/storage";
import { extractTopics, lessonTopics } from "@/features/lessons/utils/topics";
import LessonOutline from "@/features/lessons/components/lesson-outline/LessonOutline";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// conditionally imports the editor (for admins) and viewer (for students/guests)
const Editor = dynamic(() => import("@/components/layout/editor/Editor"), { ssr: false });
const LessonView = dynamic(() => import("@/features/lessons/components/lesson-viewer/LessonViewer"), { ssr: false });

const FALLBACK_BANNER = "/imgs/background.jpg";
const BANNER_CLASS = "relative h-[180px] w-full overflow-hidden rounded-xl border border-border md:h-[280px]";
// the banner never grows past the 720px reading column
const BANNER_SIZES = "(min-width: 768px) 720px, 100vw";

// "lição 03 · 4 tópicos"
const lessonMeta = (orderIndex: number | undefined, topicCount: number) =>
  `lição ${String((orderIndex ?? 0) + 1).padStart(2, "0")} · ${topicCount} ${topicCount === 1 ? "tópico" : "tópicos"}`;

// placeholder with the shape of the lesson header and banner
const LessonPageSkeleton = () => (
  <div className="mx-auto flex w-full max-w-[720px] flex-col gap-4 px-4 py-6 lg:py-8" aria-hidden="true">
    <Skeleton className="mb-4 h-4 w-40" />
    <Skeleton className="h-3 w-36" />
    <Skeleton className="h-11 w-3/4" />
    <Skeleton className="h-5 w-full" />
    <Skeleton className="mt-4 h-[180px] rounded-xl md:h-[280px]" />
  </div>
);

export default function LessonViewerPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;

  const setSelectedLessonId = useLessonStore((state) => state.setSelectedLessonId);
  const { userData } = useAuthStore();
  const { lessonData, loading, save } = useLesson(lessonId);

  // determines if the current user has editing privileges
  const isEditable = userData?.role === 'admin';

  // editor state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editorContent, setEditorContent] = useState<string | null>(null);
  const [bgColor, setBgColor] = useState('#000');
  const [imageSrc, setImageSrc] = useState(FALLBACK_BANNER);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  // syncs url with global store
  useEffect(() => {
    if (lessonId) setSelectedLessonId(lessonId);
  }, [lessonId, setSelectedLessonId]);

  // populates editor state once per lesson; later cache updates (after a save or a refetch)
  // must not overwrite what the admin is typing
  const populatedLessonId = useRef<string | null>(null);
  useEffect(() => {
    if (lessonData && isEditable && populatedLessonId.current !== lessonId) {
        populatedLessonId.current = lessonId;
        setTitle(lessonData.title);
        setDescription(lessonData.description);
        setEditorContent(lessonData.content || "");
        setBgColor(lessonData.colorTag);
        setImageSrc(lessonData.bannerImage || FALLBACK_BANNER);
    }
  }, [lessonData, isEditable, lessonId]);

  // handles image selection for preview
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files[0]) {
          const file = event.target.files[0];
          setImageFile(file);
          const reader = new FileReader();
          reader.onloadstart = () => setImageLoading(true);
          reader.onloadend = () => {
              setImageSrc(reader.result as string);
              setImageLoading(false);
          };
          reader.readAsDataURL(file);
      }
  };

  // handles the save action; useLesson reports the result with a toast
  const handleSave = async () => {
      const lessonDataPayload = {
          title,
          description,
          content: editorContent || "",
          colorTag: bgColor,
          bannerImage: imageSrc,
          topics: extractTopics(editorContent),
      };

      setSaving(true);
      if (imageFile) {
          try {
              const uploadedImageUrl = await uploadImage(imageFile);
              lessonDataPayload.bannerImage = uploadedImageUrl;
          } catch (error) {
              console.error('failed to upload image:', error);
              toast.error('Não foi possível enviar a imagem. Tente de novo.');
              setSaving(false);
              return;
          }
      }

      await save(lessonDataPayload);
      setSaving(false);
  };

  if (loading || imageLoading) {
      return <LessonPageSkeleton />;
  }

  if (!lessonData) {
      return (
        <div className="mx-auto flex min-h-[60vh] w-full max-w-[720px] flex-col justify-center gap-3 px-4">
            <h1 className="text-3xl">Lição não encontrada</h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              O link pode estar quebrado ou a prática foi removida.
            </p>
            <Button variant="secondary" asChild className="mt-2 self-start">
              <Link href="/learn">Ver lições</Link>
            </Button>
        </div>
      );
  }

  const shownTitle = isEditable ? title : lessonData.title;
  const topics = isEditable ? extractTopics(editorContent) : lessonTopics(lessonData);

  return (
    <div
      className={cn(
        "mx-auto w-full px-4 py-6 lg:py-8",
        isEditable ? "max-w-[720px]" : "max-w-[720px] lg:max-w-[968px]",
      )}
    >
      <nav aria-label="Trilha de navegação" className="mb-8 text-[13px] text-muted-foreground">
        <ol className="flex min-w-0 items-center gap-1.5">
          <li>
            <Link href="/learn" className="transition-colors duration-fast ease-out hover:text-foreground">
              Lições
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="min-w-0 truncate text-foreground">
            {shownTitle || "Sem título"}
          </li>
        </ol>
      </nav>

      <div className={cn(!isEditable && "lg:grid lg:grid-cols-[minmax(0,720px)_200px] lg:justify-between lg:gap-12")}>
        <article className="flex min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-[3px]"
                style={{ backgroundColor: isEditable ? bgColor : lessonData.colorTag }}
              />
              {lessonMeta(lessonData.orderIndex, topics.length)}
            </p>

            {isEditable ? (
              <div className="mt-2 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="lesson-title">Título</Label>
                  <Input
                    id="lesson-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex.: Luz e sombra"
                    className="h-12 text-lg font-semibold"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="lesson-description">Descrição</Label>
                  <textarea
                    id="lesson-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ex.: Como a luz direcional projeta sombras na cena."
                    rows={2}
                    className="surface-field resize-none rounded-lg px-3 py-2.5 text-sm leading-relaxed text-foreground outline-hidden placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Label htmlFor="lesson-color">Cor da lição</Label>
                  <input
                    id="lesson-color"
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-8 w-12 cursor-pointer rounded-sm border border-input bg-transparent p-0.5"
                  />
                  <span className="font-mono text-xs text-muted-foreground">{bgColor}</span>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-4xl leading-[1.05] lg:text-[44px]">{lessonData.title}</h1>
                {lessonData.description && (
                  <p className="text-lg leading-relaxed text-muted-foreground">{lessonData.description}</p>
                )}
              </>
            )}
          </header>

          {/* the banner is optional for readers; editors always see it so they can set one */}
          {isEditable ? (
            <div className={BANNER_CLASS}>
              <Image src={imageSrc} alt="" fill sizes={BANNER_SIZES} className="object-cover" priority />
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="peer sr-only"
              />
              <label
                htmlFor="image-upload"
                className="surface-raise absolute bottom-3 right-3 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-secondary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring [&_svg]:size-4"
              >
                <ImagePlus aria-hidden="true" />
                Trocar imagem
              </label>
            </div>
          ) : (
            lessonData.bannerImage && (
              <div className={BANNER_CLASS}>
                <Image src={lessonData.bannerImage} alt="" fill sizes={BANNER_SIZES} className="object-cover" priority />
              </div>
            )
          )}

          {isEditable ? (
            <>
              <Editor content={editorContent} onChange={setEditorContent} />
              <Button onClick={handleSave} disabled={saving} className="self-end">
                <Save />
                {saving ? 'Salvando…' : 'Salvar prática'}
              </Button>
            </>
          ) : (
            <LessonView lessonId={lessonId} />
          )}
        </article>

        {!isEditable && (
          <aside className="hidden lg:block">
            <LessonOutline topics={topics} className="sticky top-8" />
          </aside>
        )}
      </div>
    </div>
  );
}
