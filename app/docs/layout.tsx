import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { listGuides } from "@/lib/mdx/guides";

export const revalidate = 3600;

export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const guides = await listGuides();

  return (
    <div className="min-h-dvh bg-[#030303]">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[220px_1fr]">
        <aside className="hidden md:block">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-600">Guias</p>
          <nav className="flex flex-col gap-1">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/docs/${guide.slug}`}
                className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
              >
                {guide.title}
              </Link>
            ))}
          </nav>
        </aside>
        <article className="prose-portal min-w-0">{children}</article>
      </div>
    </div>
  );
}
