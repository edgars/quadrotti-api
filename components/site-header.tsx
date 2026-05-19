import Link from "next/link";
import { BookOpen, Boxes } from "lucide-react";
import { APP_NAME } from "@/config/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#030303]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-6">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-white">
          <Boxes className="h-4 w-4 text-violet-400" />
          {APP_NAME}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-zinc-500 md:flex">
          <Link href="/docs/getting-started" className="transition hover:text-zinc-200">
            Guias
          </Link>
          <Link href="/#apis" className="transition hover:text-zinc-200">
            APIs
          </Link>
        </nav>
        <div className="flex-1" />
        <Link
          href="/docs/getting-started"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-4 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Documentação
        </Link>
      </div>
    </header>
  );
}
