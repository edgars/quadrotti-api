"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Zap } from "lucide-react";
import type { ApiConfig } from "@/config/apis";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ApiWithMeta = ApiConfig & {
  badge?: string;
  tagline?: string;
};

export function ApiPremiumSelector({ apis }: { apis: ApiWithMeta[] }) {
  const [activeId, setActiveId] = React.useState(apis[0]?.id ?? "");
  const active = apis.find((a) => a.id === activeId) ?? apis[0];

  return (
    <section className="relative px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">APIs Premium</h2>
          <p className="mt-2 text-sm text-zinc-500">Selecione uma API para explorar endpoints, schemas e playground.</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {apis.map((api, index) => (
            <motion.button
              key={api.id}
              type="button"
              onClick={() => setActiveId(api.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className={cn(
                "relative rounded-2xl border p-5 text-left transition-all duration-300",
                activeId === api.id
                  ? "border-violet-500/40 bg-violet-500/10 shadow-[0_0_40px_-12px_rgba(139,92,246,0.45)]"
                  : "border-zinc-800/80 bg-zinc-950/40 hover:border-zinc-700"
              )}
            >
              <motion.div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"
                animate={{ opacity: activeId === api.id ? 1 : 0 }}
              />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-violet-400" />
                    <span className="font-medium text-white">{api.name}</span>
                  </div>
                  {api.badge ? (
                    <Badge variant="outline" className="mt-2 border-violet-500/30 text-violet-300">
                      {api.badge}
                    </Badge>
                  ) : null}
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                {api.tagline ?? api.description ?? "OpenAPI spec disponível no portal."}
              </p>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-8 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-6 md:p-8"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-violet-400">Preview</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{active.name}</h3>
                  <p className="mt-2 max-w-xl text-sm text-zinc-400">
                    {active.description ?? "Documentação interativa, parâmetros tipados e Try It Out via proxy seguro."}
                  </p>
                </div>
                <Link
                  href={`/${active.id}`}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-violet-500/30 bg-violet-600/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-600/30"
                >
                  Abrir referência
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
