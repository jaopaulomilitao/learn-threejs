// tiptap extensions shared by the lesson editor and viewer, so both render the same typography.
// classes follow docs/identidade/04-tipografia.md#conteúdo-das-lições-tiptap (no @tailwindcss/typography).
import { mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import ImageResize from "tiptap-extension-resize-image";
import { common, createLowlight } from "lowlight";
import Iframe from "@/lib/tiptap/extensions/Embed";
import { CodeBlockComponent } from "@/lib/tiptap/extensions/CodeBlockComponent";

const lowlight = createLowlight(common);

const BODY = "text-base leading-[1.75] text-foreground/90";

// scroll-mt keeps a heading clear of the fixed mobile header when a topic is opened
const HEADING_CLASS: Record<number, string> = {
  1: "font-display text-4xl font-semibold tracking-tight text-foreground mt-12 mb-4 first:mt-0 scroll-mt-24",
  2: "font-display text-2xl font-semibold tracking-tight text-foreground mt-10 mb-3 first:mt-0 scroll-mt-24",
  3: "text-lg font-semibold text-foreground mt-8 mb-2 first:mt-0 scroll-mt-24",
};

// gives each heading level its own classes (the stock extension only takes one class for all levels)
const LessonHeading = Heading.extend({
  renderHTML({ node, HTMLAttributes }) {
    const level = this.options.levels.includes(node.attrs.level) ? node.attrs.level : this.options.levels[0];
    return [
      `h${level}`,
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { class: HEADING_CLASS[level] }),
      0,
    ];
  },
}).configure({ levels: [1, 2, 3] });

// renders code blocks with the shared react node view (language picker and copy button)
const LessonCodeBlock = CodeBlockLowlight.extend({
  addNodeView() {
    return ReactNodeViewRenderer(CodeBlockComponent);
  },
}).configure({
  lowlight,
  defaultLanguage: "javascript",
});

export const lessonExtensions = () => [
  StarterKit.configure({
    // replaced by the extensions below
    heading: false,
    codeBlock: false,
    link: false,
    // not used by the lessons
    underline: false,
    listKeymap: false,
    trailingNode: false,
    paragraph: { HTMLAttributes: { class: `${BODY} mb-4 last:mb-0` } },
    bulletList: { HTMLAttributes: { class: `${BODY} list-disc pl-6 my-4 space-y-1 [&_p]:mb-0` } },
    orderedList: { HTMLAttributes: { class: `${BODY} list-decimal pl-6 my-4 space-y-1 [&_p]:mb-0` } },
    blockquote: {
      HTMLAttributes: {
        class: "surface-tint text-axis-z-fg rounded-lg px-4 py-3 my-6 not-italic [&>p]:text-foreground [&>p]:mb-0",
      },
    },
    code: {
      HTMLAttributes: { class: "font-mono text-[0.9em] bg-muted text-[var(--code-type)] rounded-sm px-1.5 py-0.5" },
    },
    horizontalRule: { HTMLAttributes: { class: "border-border my-10" } },
  }),
  LessonHeading,
  LessonCodeBlock,
  ImageResize,
  Iframe,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Link.configure({
    openOnClick: true,
    HTMLAttributes: {
      class: "editor-link",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  }),
];
