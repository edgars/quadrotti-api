"use client";

import * as React from "react";
import Link from "next/link";
import { Boxes, Menu } from "lucide-react";
import type { ApiConfig } from "@/config/apis";
import { APP_NAME } from "@/config/brand";
import { ApiSelector } from "@/components/api-selector";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function PortalTopbar({
  apiId,
  apis,
  apiName,
  mobileNav
}: {
  apiId: string;
  apis: ApiConfig[];
  apiName: string;
  mobileNav?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#030303]/90 backdrop-blur-xl">
      <div className="flex h-14 items-center gap-3 px-4">
        {mobileNav ? (
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Abrir navegação">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] border-zinc-800 bg-[#09090b] p-0">
              <SheetHeader className="border-b border-zinc-800 px-4 py-3">
                <SheetTitle className="text-sm">Endpoints</SheetTitle>
              </SheetHeader>
              <div className="h-[calc(100dvh-56px)]">{mobileNav}</div>
            </SheetContent>
          </Sheet>
        ) : null}

        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-zinc-200 transition hover:text-white">
          <Boxes className="h-4 w-4 text-violet-400" aria-hidden />
          {APP_NAME}
        </Link>
        <span className="text-zinc-700">/</span>
        <span className="truncate text-sm text-zinc-500">{apiName}</span>

        <div className="flex-1" />

        <ApiSelector value={apiId} apis={apis} />
        <Link
          href="/docs/getting-started"
          className="hidden rounded-md px-3 py-1.5 text-xs text-zinc-500 transition hover:text-zinc-200 sm:inline"
        >
          Guias
        </Link>
      </div>
    </header>
  );
}
