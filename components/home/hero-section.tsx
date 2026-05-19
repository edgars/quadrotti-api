"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Boxes, Sparkles } from "lucide-react";
import { GridBackground } from "@/components/home/grid-background";
import { MagneticButton } from "@/components/home/magnetic-button";
import { SparkleBackground } from "@/components/home/sparkle-background";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 }
};

export function HeroSection({ defaultApiId }: { defaultApiId: string }) {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-28 md:pt-36">
      <GridBackground />
      <SparkleBackground />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200"
        >
          <Sparkles className="h-3.5 w-3.5" />
          API Product Portal · World-class developer experience
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="text-gradient">Construa integrações</span>
          <br />
          <span className="text-gradient-accent">com confiança e velocidade</span>
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg"
        >
          Uma vitrine de produto para suas APIs — referência interativa, guias narrativos e playground
          integrado. Design premium, documentação viva e testes sem fricção.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href={`/${defaultApiId}`}>
            <Boxes className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
            Explorar APIs
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </MagneticButton>
          <MagneticButton href="/docs/getting-started" variant="ghost">
            <BookOpen className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
            Getting Started
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
