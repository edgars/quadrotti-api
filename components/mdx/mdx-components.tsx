import * as React from "react";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { MermaidDiagram } from "@/components/mdx/mermaid-diagram";

function getLanguage(className?: string): string | null {
  if (!className || typeof className !== "string") return null;
  const match = /language-([\w-]+)/.exec(className);
  return match?.[1] ?? null;
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    if (props.children !== undefined) return extractText(props.children);
  }
  return "";
}

function PreBlock({ children, ...props }: React.ComponentPropsWithoutRef<"pre">) {
  const child = React.Children.toArray(children)[0];
  if (React.isValidElement(child)) {
    const codeProps = child.props as { className?: string; children?: React.ReactNode };
    const lang = getLanguage(codeProps.className);
    if (lang === "mermaid") {
      const chart = extractText(codeProps.children).trim();
      if (chart) return <MermaidDiagram chart={chart} />;
    }
  }

  return (
    <pre
      className="mt-4 overflow-x-auto rounded-xl border border-zinc-800 bg-[#0a0a0c] p-4 font-mono text-sm text-zinc-300"
      {...props}
    >
      {children}
    </pre>
  );
}

export function Mermaid({ children }: { children: string }) {
  const chart = typeof children === "string" ? children.trim() : extractText(children).trim();
  return <MermaidDiagram chart={chart} />;
}

export const mdxComponents: MDXComponents = {
  Mermaid,
  h1: (props) => <h1 className="mt-8 text-3xl font-semibold tracking-tight text-white" {...props} />,
  h2: (props) => <h2 className="mt-10 text-xl font-semibold text-zinc-100" {...props} />,
  h3: (props) => <h3 className="mt-6 text-lg font-medium text-zinc-200" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed text-zinc-400" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-zinc-400" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-zinc-400" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  a: ({ href, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return <a href={href} className="text-violet-300 hover:underline" target="_blank" rel="noreferrer" {...props} />;
    }
    return <Link href={href ?? "#"} className="text-violet-300 hover:underline" {...props} />;
  },
  code: ({ className, children, ...props }) => {
    const lang = getLanguage(className);
    if (lang === "mermaid") {
      const chart = extractText(children).trim();
      if (chart) return <MermaidDiagram chart={chart} />;
    }
    return (
      <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-sm text-violet-200" {...props}>
        {children}
      </code>
    );
  },
  pre: (props) => <PreBlock {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-4 border-l-2 border-violet-500/50 pl-4 text-zinc-400" {...props} />
  ),
  table: (props) => (
    <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-800">
      <table className="w-full text-sm text-zinc-400" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-zinc-800 bg-zinc-900/80 px-4 py-2 text-left font-medium text-zinc-200" {...props} />,
  td: (props) => <td className="border-b border-zinc-800/50 px-4 py-2" {...props} />
};
