import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MathContentProps {
  content: string;
  className?: string;
}

/**
 * Normalizes LaTeX delimiters (\(...\) and \[...\]) to $...$ and $$...$$
 * outside fenced/inline code blocks so remark-math renders every formula consistently.
 */
function normalizeLatexDelimiters(raw: string): string {
  if (!raw) return '';
  // Split around backtick code blocks or inline code so we never touch code snippets
  const segments = raw.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
  return segments
    .map((segment, index) => {
      if (index % 2 === 1) return segment;
      return segment
        .replace(/\\\[([\s\S]*?)\\\]/g, (_match, inner: string) => {
          return `\n$$\n${inner.trim()}\n$$\n`;
        })
        .replace(/\\\(([\s\S]*?)\\\)/g, (_match, inner: string) => {
          return `$${inner.trim()}$`;
        });
    })
    .join('');
}

export function MathContent({ content, className = '' }: MathContentProps) {
  const normalized = normalizeLatexDelimiters(content);

  return (
    <div className={`math-prose text-[15px] leading-relaxed text-slate-800 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          a: ({ href, children }) => {
            const safeHref =
              href && (href.startsWith('https://') || href.startsWith('http://'))
                ? href
                : undefined;
            if (!safeHref) {
              return <span className="underline">{children}</span>;
            }
            return (
              <a
                href={safeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 underline underline-offset-2 hover:text-sky-800"
              >
                {children}
              </a>
            );
          },
          code: ({ className: codeClassName, children }) => {
            const isBlock = Boolean(codeClassName);
            if (isBlock) {
              return (
                <code className="block overflow-x-auto rounded-lg bg-slate-100 p-3 font-mono text-xs text-slate-800">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] text-slate-800">
                {children}
              </code>
            );
          },
          table: ({ children }) => (
            <div className="my-3 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-left text-sm tabular-nums">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-900">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-slate-100 px-3 py-2 text-slate-700">
              {children}
            </td>
          ),
        }}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
}
