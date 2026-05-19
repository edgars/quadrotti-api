import { ApiFlowSection } from "@/components/home/api-flow-section";
import { ApiPremiumSelector } from "@/components/home/api-premium-selector";
import { HeroSection } from "@/components/home/hero-section";
import { SiteHeader } from "@/components/site-header";
import { getDefaultApiId, listApis } from "@/config/apis";
import { getOpenApiDocument } from "@/lib/openapi";
import Link from "next/link";
import { BookOpen, Code2, Zap } from "lucide-react";

export const revalidate = 3600;

export default async function HomePage() {
  const apis = await listApis();
  const defaultApiId = await getDefaultApiId();

  const apisWithMeta = await Promise.all(
    apis.map(async (api) => {
      try {
        const doc = await getOpenApiDocument(api.id);
        const info = doc.info as { title?: string; description?: string; version?: string } | undefined;
        return {
          ...api,
          name: info?.title ?? api.name,
          description: api.description ?? info?.description,
          badge: info?.version ? `v${info.version}` : undefined,
          tagline: info?.description?.slice(0, 120)
        };
      } catch {
        return api;
      }
    })
  );

  return (
    <div className="min-h-dvh bg-[#030303]">
      <SiteHeader />
      <HeroSection defaultApiId={defaultApiId} />

      <section id="apis">
        <ApiPremiumSelector apis={apisWithMeta} />
      </section>

      <section className="border-t border-zinc-800/80 px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Zap className="h-5 w-5 text-violet-400" />}
            title="Referência viva"
            description="OpenAPI parseado no build com navegação por tags e métodos HTTP."
          />
          <FeatureCard
            icon={<Code2 className="h-5 w-5 text-fuchsia-400" />}
            title="Playground integrado"
            description="Try It Out com proxy CORS, snippets cURL/JS/Python e resposta JSON destacada."
          />
          <FeatureCard
            icon={<BookOpen className="h-5 w-5 text-sky-400" />}
            title="Guias narrativos"
            description="MDX para onboarding, autenticação e webhooks com tipografia refinada."
          />
        </div>
      </section>

      <ApiFlowSection />

      <footer className="border-t border-zinc-800/80 px-6 py-8 text-center text-xs text-zinc-600">
        <Link href="/docs/getting-started" className="text-violet-400 hover:underline">
          Ver documentação
        </Link>
        <span className="mx-2">·</span>
        <span>Quadrotti API Product Portal</span>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-6">
      {icon}
      <h3 className="mt-4 font-medium text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-500">{description}</p>
    </div>
  );
}
