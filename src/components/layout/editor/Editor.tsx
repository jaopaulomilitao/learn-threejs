'use client';
import { useEffect, Dispatch, SetStateAction } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import {
  AppWindow,
  Bold,
  Heading1,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  SquareCode,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignJustify,
  TextAlignStart,
  TextQuote,
} from 'lucide-react';
import { toast } from 'sonner';
import { uploadImage } from '@/features/images/api/storage';
import ExtensionButton from '@/components/ui/extension-button/ExtensionButton';
import { lessonExtensions } from '@/lib/tiptap/extensions/lesson-extensions';

interface EditorProps {
  content: string | null;
  onChange: Dispatch<SetStateAction<string | null>>;
}

// thin vertical line between toolbar groups
const ToolbarDivider = () => <div aria-hidden="true" className="mx-1 w-px self-stretch bg-border" />;

const Editor: React.FC<EditorProps> = ({ content, onChange }) => {
  const editor = useEditor({
    // renders on the client only (required by tiptap 3 when the page is server-rendered)
    immediatelyRender: false,
    // keeps the toolbar active states in sync (tiptap 3 no longer re-renders on every transaction)
    shouldRerenderOnTransaction: true,
    extensions: lessonExtensions(),
    editorProps: {
      attributes: {
        // the surrounding field shows the focus ring
        class: 'min-h-[300px] outline-hidden',
        'aria-label': 'Conteúdo da prática',
      },
    },
    content: content || '',
    onUpdate: ({ editor }) => {
      const updatedContent = editor.getHTML();
      onChange(updatedContent);
    },
  });

  // syncs external content changes with the editor instance
  useEffect(() => {
    if (editor && content !== null && content !== editor.getHTML()) {
      editor.commands.setContent(content, { emitUpdate: false, parseOptions: { preserveWhitespace: 'full' } });
    }
  }, [content, editor]);

  if (!editor) {
    return null;
  }

  // handles the local file selection and upload to firebase storage
  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
      if (input.files?.[0]) {
        const file = input.files[0];

        if (file.size > 2 * 1024 * 1024) {
          toast.error('A imagem passa de 2 MB.');
          return;
        }

        try {
          const imageUrl = await uploadImage(file);
          editor.chain().focus().insertContent({
            type: 'image',
            attrs: { src: imageUrl, class: 'resizable-image rounded-lg my-4' },
          }).run();
        } catch (error) {
          console.error('failed to upload image:', error);
          toast.error('Não foi possível enviar a imagem. Tente de novo.');
        }
      }
    };
    input.click();
  };

  // requests the iframe tag and extracts src to embed external content
  const handleInsertIframe = () => {
    const fullIframeCode = prompt("Cole o código do iframe:");
    if (fullIframeCode) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = fullIframeCode;
      const iframeElement = tempDiv.querySelector('iframe');
      const src = iframeElement ? iframeElement.getAttribute('src') : null;
      const title = iframeElement ? iframeElement.getAttribute('title') : '';

      if (src) {
        editor.chain().focus().insertContent({
          type: 'iframe',
          attrs: {
            src: src,
            title: title,
            height: '400',
            style: 'width: 100%; border-radius: 0.5rem; margin: 1rem 0;',
          },
        }).run();
      } else {
        toast.error('Não foi possível ler o endereço do iframe. Confira o código colado.');
      }
    }
  };

  // applies a hyperlink to the currently selected text
  const handleAddLink = () => {
    const url = prompt('Endereço do link:');
    if (url) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    }
  };

  const chain = () => editor.chain().focus();

  return (
    <div className="flex flex-col gap-4">
      {/* sticks below the fixed mobile header, and near the top on desktop */}
      <div
        role="toolbar"
        aria-label="Formatação"
        className="sticky top-20 z-30 flex w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-panel p-1.5 lg:top-4"
      >
        <ExtensionButton icon={Bold} label="Negrito" isActive={editor.isActive('bold')} onClick={() => chain().toggleBold().run()} />
        <ExtensionButton icon={Italic} label="Itálico" isActive={editor.isActive('italic')} onClick={() => chain().toggleItalic().run()} />

        <ToolbarDivider />

        <ExtensionButton icon={Heading1} label="Título 1" isActive={editor.isActive('heading', { level: 1 })} onClick={() => chain().toggleHeading({ level: 1 }).run()} />
        <ExtensionButton icon={Heading2} label="Título 2" isActive={editor.isActive('heading', { level: 2 })} onClick={() => chain().toggleHeading({ level: 2 }).run()} />
        <ExtensionButton icon={Heading3} label="Título 3" isActive={editor.isActive('heading', { level: 3 })} onClick={() => chain().toggleHeading({ level: 3 }).run()} />

        <ToolbarDivider />

        <ExtensionButton icon={TextQuote} label="Citação" isActive={editor.isActive('blockquote')} onClick={() => chain().toggleBlockquote().run()} />
        <ExtensionButton icon={SquareCode} label="Bloco de código" isActive={editor.isActive('codeBlock')} onClick={() => chain().toggleCodeBlock().run()} />
        <ExtensionButton icon={List} label="Lista" isActive={editor.isActive('bulletList')} onClick={() => chain().toggleBulletList().run()} />
        <ExtensionButton icon={ListOrdered} label="Lista numerada" isActive={editor.isActive('orderedList')} onClick={() => chain().toggleOrderedList().run()} />

        <ToolbarDivider />

        <ExtensionButton icon={ImageIcon} label="Inserir imagem" onClick={handleImageUpload} />
        <ExtensionButton icon={AppWindow} label="Incorporar iframe" onClick={handleInsertIframe} />
        <ExtensionButton icon={LinkIcon} label="Link" isActive={editor.isActive('link')} onClick={handleAddLink} />

        <ToolbarDivider />

        <ExtensionButton icon={TextAlignStart} label="Alinhar à esquerda" isActive={editor.isActive({ textAlign: 'left' })} onClick={() => chain().setTextAlign('left').run()} />
        <ExtensionButton icon={TextAlignCenter} label="Centralizar" isActive={editor.isActive({ textAlign: 'center' })} onClick={() => chain().setTextAlign('center').run()} />
        <ExtensionButton icon={TextAlignEnd} label="Alinhar à direita" isActive={editor.isActive({ textAlign: 'right' })} onClick={() => chain().setTextAlign('right').run()} />
        <ExtensionButton icon={TextAlignJustify} label="Justificar" isActive={editor.isActive({ textAlign: 'justify' })} onClick={() => chain().setTextAlign('justify').run()} />
      </div>

      <div className="surface-field rounded-lg px-4 py-5 md:px-6">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default Editor;
