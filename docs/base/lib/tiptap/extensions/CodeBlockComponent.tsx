// destination: src/lib/tiptap/extensions/CodeBlockComponent.tsx (replaces the current file)
// what changes
//   - card surface + translucent header bar, colors from the "eixos" code theme (code-theme.css)
//   - no inline hex styles; react-icons/fa -> lucide-react
//   - the copy button announces the result (aria-live) instead of only swapping the icon
import { NodeViewContent, NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

const LANGUAGES = [
  { value: "null", label: "auto" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "json", label: "JSON" },
  { value: "python", label: "Python" },
  { value: "glsl", label: "GLSL (shaders)" },
  { value: "bash", label: "Terminal (bash)" },
];

export const CodeBlockComponent = ({ node, updateAttributes, editor }: NodeViewProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const language = (node.attrs.language as string | null) || "javascript";

  // copies the code block text content to the clipboard
  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(node.textContent);
    setIsCopied(true);
    // resets the copy state after 2 seconds
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <NodeViewWrapper className="not-prose surface-card my-6 rounded-xl [--plate-fill:var(--code-bg)]">
      <div
        contentEditable={false}
        className="flex h-11 select-none items-center justify-between rounded-t-xl border-b border-border bg-[var(--code-bar)] pl-4 pr-2 font-mono text-xs text-muted-foreground"
      >
        {editor.isEditable ? (
          <label className="flex items-center gap-2">
            <span className="sr-only">Linguagem do bloco de código</span>
            <select
              className="cursor-pointer bg-transparent outline-hidden transition-colors hover:text-foreground focus-visible:text-foreground"
              defaultValue={language}
              onChange={(event) => updateAttributes({ language: event.target.value })}
            >
              {LANGUAGES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 rounded-[2px] bg-[var(--code-type)]" />
            {language}
          </span>
        )}

        <button
          type="button"
          onClick={handleCopyCode}
          className="surface-raise inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs text-secondary-foreground"
        >
          {isCopied ? (
            <Check aria-hidden="true" className="size-3.5 text-axis-y-fg" />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" />
          )}
          <span aria-live="polite">{isCopied ? "copiado" : "copiar"}</span>
        </button>
      </div>

      <pre className="m-0! overflow-x-auto bg-transparent! px-5 py-4 font-mono text-sm leading-[1.8] custom-scrollbar">
        {/* the hljs class maps the lowlight tokens to code-theme.css. whitespace-pre! beats the inline
            pre-wrap that NodeViewContent sets, so long lines scroll inside the block instead of wrapping */}
        <NodeViewContent<'code'> as="code" className={`hljs language-${language} whitespace-pre!`} />
      </pre>
    </NodeViewWrapper>
  );
};
