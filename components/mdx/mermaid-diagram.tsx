"use client";

import * as React from "react";
import mermaid from "mermaid";
import { cn } from "@/lib/utils";

let mermaidReady = false;

function ensureMermaid() {
  if (mermaidReady) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "dark",
    themeVariables: {
      primaryColor: "#7c3aed",
      primaryTextColor: "#fafafa",
      primaryBorderColor: "#6d28d9",
      lineColor: "#a1a1aa",
      secondaryColor: "#27272a",
      tertiaryColor: "#18181b",
      background: "#09090b",
      mainBkg: "#18181b",
      nodeBorder: "#3f3f46",
      clusterBkg: "#0a0a0c",
      titleColor: "#e4e4e7",
      edgeLabelBackground: "#18181b"
    },
    fontFamily: '"Elms Sans", system-ui, sans-serif'
  });
  mermaidReady = true;
}

export function MermaidDiagram({ chart, className }: { chart: string; className?: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [error, setError] = React.useState<string | null>(null);
  const renderId = React.useId().replace(/:/g, "");

  React.useEffect(() => {
    const source = chart.trim();
    if (!source) return;

    let cancelled = false;
    const el: HTMLDivElement | null = containerRef.current;
    if (!el) return;
    const node = el;

    async function render() {
      ensureMermaid();
      setError(null);
      node.innerHTML = "";

      try {
        const { svg, bindFunctions } = await mermaid.render(`mermaid-${renderId}`, source);
        if (cancelled) return;
        node.innerHTML = svg;
        bindFunctions?.(node);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Falha ao renderizar diagrama Mermaid.");
        }
      }
    }

    void render();
    return () => {
      cancelled = true;
    };
  }, [chart, renderId]);

  if (error) {
    return (
      <div
        className={cn(
          "my-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300",
          className
        )}
      >
        {error}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mermaid-diagram my-6 overflow-x-auto rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-6",
        "[&_svg]:mx-auto [&_svg]:max-w-full",
        className
      )}
    >
      <div ref={containerRef} aria-label="Diagrama Mermaid" />
    </div>
  );
}
