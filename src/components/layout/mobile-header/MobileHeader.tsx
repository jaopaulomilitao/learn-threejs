"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { UserAvatar } from "@/components/ui/user-avatar";
import Sidebar from "@/components/layout/sidebar/Sidebar";
import { useAuthStore } from "@/features/auth/store/useAuthStore";

interface MobileHeaderProps {
  selectedLessonId: string | null;
  onSelectLesson: (lessonId: string) => void;
}

const MobileHeader = ({ selectedLessonId, onSelectLesson }: MobileHeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const { user, userData } = useAuthStore();

  // a visitor has no user, no profile or the mocked "john doe" profile
  const isVisitor =
    !user ||
    !userData ||
    userData.name?.toLowerCase() === "john doe";

  const handleSelectAndClose = (lessonId: string) => {
    onSelectLesson(lessonId);
    setIsOpen(false);
  };

  return (
    // a fixed bar over scrolling content: the only place where backdrop-blur is allowed
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-panel/90 px-3 backdrop-blur lg:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Abrir menu" className="size-11">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>

        <SheetContent side="left" className="w-[280px] gap-0 p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Sidebar
            isMobile
            selectedLessonId={selectedLessonId}
            onSelectLesson={handleSelectAndClose}
          />
        </SheetContent>
      </Sheet>

      <div className="flex flex-1 justify-center">
        <img src="/ui/logo-horizontal.svg" alt="Graphics is Cool" className="h-6 object-contain" />
      </div>

      {/* keeps the logo centered when there is no avatar */}
      {!isVisitor ? (
        <UserAvatar name={userData?.name} className="mx-1.5" />
      ) : (
        <div className="size-11 shrink-0" aria-hidden="true" />
      )}
    </header>
  );
};

export default MobileHeader;
