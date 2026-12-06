"use client";

import { useEffect, useState, HTMLAttributes, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  EllipsisVertical,
  Eye,
  EyeOff,
  FilePlus,
  GripVertical,
  LogOut,
  Map as MapIcon,
  Trash2,
  Users,
} from "lucide-react";
import {
  fetchLessons,
  addLesson,
  deleteLesson,
  updateLesson,
  updateLessonsBatch,
} from "@/features/lessons/api/firestore";
import { useLessonStore } from "@/features/lessons/store/useLessonStore";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useTeamStore } from "@/features/teams/store/useTeamStore";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PixelCounter } from "@/components/ui/pixel-counter";
import { Skeleton } from "@/components/ui/skeleton";
import { UserAvatar } from "@/components/ui/user-avatar";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Lesson {
  id: string;
  title: string;
  colorTag: string;
  orderIndex?: number;
  content?: string;
  topics?: string[];
  visible?: boolean;
}

interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  onSelectLesson: (lessonId: string) => void;
  selectedLessonId: string | null;
  isEditable?: boolean;
  isMobile?: boolean;
}

interface SortableLessonRowProps {
  lesson: Lesson;
  position: number;
  isSelected: boolean;
  isEditable: boolean;
  onDelete: (lesson: Lesson) => void;
  onToggleVisibility: (id: string, currentVisibility?: boolean) => void;
}

// builds the classes of a top-level navigation link; the current page is raised.
// below lg the sidebar only lives in the mobile sheet, where touch targets grow to 44px
const navLinkClass = (isActive: boolean) =>
  cn(
    "flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm font-medium max-lg:h-11 transition-colors duration-fast ease-out [&_svg]:size-4 [&_svg]:shrink-0",
    isActive
      ? "surface-raise text-foreground"
      : "text-muted-foreground hover:bg-accent hover:text-foreground",
  );

// lesson row — flat list, the selected row is raised; admins also get a drag handle and a menu
const SortableLessonRow = ({
  lesson,
  position,
  isSelected,
  isEditable,
  onDelete,
  onToggleVisibility,
}: SortableLessonRowProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lesson.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const setActiveTopic = useLessonStore((state) => state.setActiveTopic);
  const isHidden = lesson.visible === false;

  const extractedTopics = useMemo(() => {
    if (lesson.topics && lesson.topics.length > 0) {
      return lesson.topics;
    }
    if (!lesson.content || typeof window === "undefined") return [];

    const parser = new DOMParser();
    const doc = parser.parseFromString(lesson.content, "text/html");
    const headings = Array.from(doc.querySelectorAll("h1, h2, h3"));

    return headings
      .map((h) => h.textContent?.trim() || "")
      .filter((text) => text.length > 0);
  }, [lesson.content, lesson.topics]);

  return (
    <AccordionItem
      value={lesson.id}
      ref={setNodeRef}
      style={style}
      className={cn(
        "border-0",
        isDragging && "relative z-10 opacity-90",
        isHidden && isEditable && "opacity-60",
      )}
    >
      <div className="flex items-center gap-0.5">
        {isEditable && (
          <button
            type="button"
            {...listeners}
            {...attributes}
            aria-label={`Reordenar ${lesson.title}`}
            className="flex h-10 w-5 shrink-0 cursor-grab max-lg:h-11 touch-none items-center justify-center rounded-sm text-muted-foreground hover:text-foreground active:cursor-grabbing"
          >
            <GripVertical className="size-4" aria-hidden="true" />
          </button>
        )}

        {/* the trigger sits inside a flex header that does not grow on its own */}
        <div className="min-w-0 flex-1">
          <AccordionTrigger
            aria-current={isSelected ? "page" : undefined}
            className={cn(
              "h-10 min-w-0 gap-2.5 rounded-md px-2.5 py-0 text-sm font-medium max-lg:h-11 transition-colors duration-fast ease-out hover:no-underline [&>svg:last-child]:hidden",
              isSelected
                ? "surface-raise text-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-[3px]"
              style={{ backgroundColor: lesson.colorTag }}
            />
            <span className="flex-1 truncate text-left">{lesson.title}</span>
            {isHidden && (
              <span className="flex shrink-0 text-muted-foreground">
                <EyeOff className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(oculta)</span>
              </span>
            )}
            <span className="font-mono text-[11px] text-muted-foreground">
              {String(position).padStart(2, "0")}
            </span>
          </AccordionTrigger>
        </div>

        {isEditable && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Opções de ${lesson.title}`}
                className="shrink-0"
              >
                <EllipsisVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={() => onToggleVisibility(lesson.id, lesson.visible)}
              >
                {isHidden ? <Eye /> : <EyeOff />}
                {isHidden ? "Tornar visível" : "Ocultar prática"}
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => onDelete(lesson)}
              >
                <Trash2 />
                Excluir prática
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <AccordionContent className="pb-1">
        {extractedTopics.length > 0 ? (
          <ol className="ml-[15px] mt-1 flex flex-col border-l border-border pl-4">
            {extractedTopics.map((topic) => (
              <li key={topic}>
                <button
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  title={topic}
                  className="w-full truncate py-1.5 text-left text-[13px] text-muted-foreground transition-colors duration-fast ease-out hover:text-foreground"
                >
                  {topic}
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="ml-[15px] mt-1 border-l border-border py-1.5 pl-4 text-[13px] text-muted-foreground">
            Sem tópicos ainda
          </p>
        )}
      </AccordionContent>
    </AccordionItem>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  onSelectLesson,
  selectedLessonId,
  isEditable = false,
  isMobile = false,
}) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingDelete, setPendingDelete] = useState<Lesson | null>(null);

  const pathname = usePathname();
  const { user, userData, logout } = useAuthStore();
  const { teams, loadData: loadTeams } = useTeamStore();

  const canEdit = isEditable || userData?.role === "admin";

  // a visitor has no user, no profile or the mocked "john doe" profile
  const isVisitor =
    !user ||
    !userData ||
    userData.name?.toLowerCase() === "john doe";

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  useEffect(() => {
    const loadLessons = async () => {
      setLoading(true);
      const lessonsData = await fetchLessons();
      setLessons(lessonsData as Lesson[]);
      setLoading(false);
    };
    loadLessons();
  }, []);

  const handleAddLesson = async () => {
    const newLesson = {
      title: "Nova Lição",
      description: "Descrição da nova lição",
      content: "<h2>Introdução</h2><p>Conteúdo inicial...</p>",
      colorTag: "#f43f5e",
      bannerImage: "",
      visible: true,
    };
    await addLesson(newLesson, null);
    const lessonsData = await fetchLessons();
    setLessons(lessonsData as Lesson[]);
  };

  // deletes the lesson chosen in the confirmation dialog
  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const { id } = pendingDelete;
    setPendingDelete(null);

    setLessons((prev) => prev.filter((lesson) => lesson.id !== id));
    try {
      await deleteLesson(id);
      if (selectedLessonId === id) onSelectLesson("");
    } catch (error) {
      console.error("failed to delete lesson:", error);
      const lessonsData = await fetchLessons();
      setLessons(lessonsData as Lesson[]);
    }
  };

  const handleToggleVisibility = async (
    id: string,
    currentVisibility?: boolean,
  ) => {
    const newVisibility = currentVisibility === false ? true : false;

    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: newVisibility } : l)),
    );

    try {
      await updateLesson(id, { visible: newVisibility });
    } catch (error) {
      console.error("failed to toggle visibility:", error);
      setLessons((prev) =>
        prev.map((l) =>
          l.id === id ? { ...l, visible: currentVisibility } : l,
        ),
      );
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setLessons((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newArray = arrayMove(items, oldIndex, newIndex);
        const updatedArray = newArray.map((lesson, index) => ({
          ...lesson,
          orderIndex: index,
        }));

        const payload = updatedArray.map((l) => ({
          id: l.id,
          orderIndex: l.orderIndex as number,
        }));

        updateLessonsBatch(payload).catch((err) =>
          console.error("failed to batch update:", err),
        );

        return updatedArray;
      });
    }
  };

  const displayedLessons = canEdit
    ? lessons
    : lessons.filter((l) => l.visible !== false);

  useEffect(() => {
      if (user && userData?.teamId && !isVisitor) {
          loadTeams();
      }
  }, [user, userData, loadTeams, isVisitor]);

  const userTeamName = useMemo(() => {
      if (!userData?.teamId) return "Sem equipe";
      const team = teams.find(t => t.id === userData.teamId);
      return team ? team.name : `Equipe ${userData.teamId.substring(0,4)}...`;
  }, [userData, teams]);

  return (
    <aside
      className={cn(
        "flex flex-col bg-panel px-3 pb-4 pt-5",
        // inside the mobile sheet it stays in the flow, so the sheet close button stays on top
        isMobile
          ? "h-full w-full"
          : "fixed left-0 top-0 z-50 hidden h-screen w-[280px] border-r border-border lg:flex",
      )}
    >
      <div className="shrink-0 px-2.5 pb-5">
        <img
          src="/ui/logo-horizontal.svg"
          alt="Graphics is Cool"
          className="h-[30px] object-contain"
        />
      </div>

      <nav aria-label="Principal" className="flex shrink-0 flex-col gap-0.5">
        {/* roadmap is open to everyone, visitors included */}
        <Link
          href="/roadmap"
          aria-current={pathname === "/roadmap" ? "page" : undefined}
          className={navLinkClass(pathname === "/roadmap")}
        >
          <MapIcon aria-hidden="true" />
          Roadmap
        </Link>

        {/* team pages need a real account */}
        {!isVisitor && (
          <Link
            href="/team"
            aria-current={pathname === "/team" ? "page" : undefined}
            className={navLinkClass(pathname === "/team")}
          >
            <Users aria-hidden="true" />
            {canEdit ? "Gestão de equipes" : "Minha equipe"}
          </Link>
        )}
      </nav>

      <h2
        id="sidebar-lessons"
        className="mt-6 shrink-0 px-2.5 pb-2 font-mono text-xs font-normal tracking-normal text-muted-foreground"
      >
        lições
      </h2>

      {/* the gutter keeps the raised plates of the rows inside the scroll area */}
      <div className="custom-scrollbar -mx-1 min-h-0 flex-1 overflow-y-auto px-1 pb-2">
        {loading ? (
          <div className="flex flex-col gap-1" aria-hidden="true">
            <Skeleton className="h-10 rounded-md" />
            <Skeleton className="h-10 rounded-md" />
            <Skeleton className="h-10 rounded-md" />
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={displayedLessons.map((l) => l.id)}
              strategy={verticalListSortingStrategy}
            >
              <Accordion
                type="single"
                collapsible
                value={selectedLessonId || ""}
                onValueChange={onSelectLesson}
                aria-labelledby="sidebar-lessons"
                className="gap-0.5"
              >
                {displayedLessons.map((lesson, index) => (
                  <SortableLessonRow
                    key={lesson.id}
                    lesson={lesson}
                    position={index + 1}
                    isSelected={selectedLessonId === lesson.id}
                    isEditable={canEdit}
                    onDelete={setPendingDelete}
                    onToggleVisibility={handleToggleVisibility}
                  />
                ))}
              </Accordion>
            </SortableContext>
          </DndContext>
        )}

        {canEdit && !loading && (
          <Button
            variant="secondary"
            size="sm"
            onClick={handleAddLesson}
            className="mt-3 w-full"
          >
            <FilePlus />
            Adicionar prática
          </Button>
        )}
      </div>

      {/* the profile footer is only for real accounts */}
      {!isVisitor && (
        <div className="mt-3 shrink-0 border-t border-border pt-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors duration-fast ease-out hover:bg-accent"
              >
                <UserAvatar name={userData.name} size="lg" />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-sm font-medium text-foreground">
                    {userData.name || "Usuário"}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {userTeamName}
                  </span>
                </span>
                <PixelCounter
                  value={userData.pixels ?? 0}
                  className="shrink-0 text-sm text-foreground"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="w-56">
              <DropdownMenuItem variant="destructive" onClick={logout}>
                <LogOut />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      <Dialog
        open={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
      >
        <DialogContent className="surface-card rounded-xl border-0">
          <DialogHeader>
            <DialogTitle>Excluir “{pendingDelete?.title}”?</DialogTitle>
            <DialogDescription>
              A prática e o conteúdo dela serão apagados. Isso não pode ser desfeito.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setPendingDelete(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              <Trash2 />
              Excluir prática
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </aside>
  );
};

export default Sidebar;
