"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function MagneticButton({ href, children, variant = "primary", className }: MagneticButtonProps) {
  const ref = React.useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.15);
    y.set(offsetY * 0.15);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div style={{ x: springX, y: springY }} className="inline-block">
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(
          "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors",
          variant === "primary" &&
            "border border-violet-500/30 bg-violet-600/20 text-white shadow-[0_0_32px_-8px_rgba(139,92,246,0.5)] hover:border-violet-400/50 hover:bg-violet-600/30",
          variant === "ghost" &&
            "border border-zinc-800 bg-zinc-950/50 text-zinc-300 backdrop-blur hover:border-zinc-700 hover:text-white",
          className
        )}
      >
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600/0 via-violet-400/10 to-fuchsia-600/0 opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="relative inline-flex items-center gap-2">{children}</span>
      </Link>
    </motion.div>
  );
}
