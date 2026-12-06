'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import { lessonExtensions } from '@/lib/tiptap/extensions/lesson-extensions';

interface ViewerProps {
  content: string;
}

// renders a lesson read-only, with the same extensions (and typography) as the editor
const Viewer: React.FC<ViewerProps> = ({ content }) => {
  const editor = useEditor({
    editable: false,
    // renders on the client only (required by tiptap 3 when the page is server-rendered)
    immediatelyRender: false,
    extensions: lessonExtensions(),
    content: content,
  });

  if (!editor) {
    return null;
  }

  return <EditorContent editor={editor} />;
};

export default Viewer;
