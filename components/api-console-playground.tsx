"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { buildCodeSnippet, type SnippetLanguage } from "@/lib/code-snippets";
import type { OperationDetails, OperationParameter } from "@/lib/openapi/operation-types";
import { cn } from "@/lib/utils";

type ProxyResponse =
  | {
      ok: true;
      status: number;
      statusText: string;
      headers: Record<string, string>;
      setCookie?: string[] | string | null;
      bodyType: "json" | "text" | "base64";
      body: unknown;
    }
  | { ok: false; error: string };

const SNIPPET_TABS: { id: SnippetLanguage; label: string }[] = [
  { id: "curl", label: "cURL" },
  { id: "javascript", label: "JavaScript" },
  { id: "python", label: "Python" }
];

export function ApiConsolePlayground({
  apiId,
  operation,
  defaultBaseUrl
}: {
  apiId: string;
  operation: OperationDetails;
  defaultBaseUrl: string;
}) {
  const [baseUrl, setBaseUrl] = React.useState(defaultBaseUrl);
  const [bearerToken, setBearerToken] = React.useState("");
  const [pathParams, setPathParams] = React.useState<Record<string, string>>({});
  const [queryParams, setQueryParams] = React.useState<Record<string, string>>({});
  const [body, setBody] = React.useState(() => initialBody(operation));
  const [response, setResponse] = React.useState<ProxyResponse | null>(null);
  const [isRunning, setIsRunning] = React.useState(false);
  const [snippetLang, setSnippetLang] = React.useState<SnippetLanguage>("curl");
  const [mainTab, setMainTab] = React.useState<"try" | "code">("try");

  React.useEffect(() => {
    const key = `api-portal:bearer:${apiId}`;
    const saved = window.localStorage.getItem(key);
    if (saved) setBearerToken(saved);
  }, [apiId]);

  React.useEffect(() => {
    const key = `api-portal:bearer:${apiId}`;
    if (bearerToken) window.localStorage.setItem(key, bearerToken);
    else window.localStorage.removeItem(key);
  }, [apiId, bearerToken]);

  const pathParamDefs = operation.parameters.filter((p) => p.in === "path");
  const queryParamDefs = operation.parameters.filter((p) => p.in === "query");
  const snippet = buildCodeSnippet(snippetLang, operation, baseUrl, pathParams, queryParams, body);

  async function run() {
    setIsRunning(true);
    setResponse(null);
    try {
      const headers: Record<string, string> = { accept: "application/json" };
      const contentType = operation.requestBody?.contentType ?? "application/json";
      if (bearerToken) headers.authorization = `Bearer ${bearerToken}`;
      const parsedBody = parseBody(body, contentType);

      const res = await fetch("/api/proxy", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          apiId,
          method: operation.method,
          path: fillPath(operation.path, pathParams),
          baseUrl,
          query: queryParams,
          headers,
          body: parsedBody,
          contentType
        })
      });

      setResponse((await res.json()) as ProxyResponse);
    } catch (e) {
      setResponse({ ok: false, error: e instanceof Error ? e.message : String(e) });
    } finally {
      setIsRunning(false);
    }
  }

  function reset() {
    setBaseUrl(defaultBaseUrl);
    setPathParams({});
    setQueryParams({});
    setBody(initialBody(operation));
    setResponse(null);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="flex h-full flex-col"
    >
      <div className="flex items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-white">Console</p>
          <div className="flex items-center gap-2">
            <Badge variant={methodToBadge(operation.method)} className="uppercase text-[10px]">
              {operation.method}
            </Badge>
            <span className="truncate font-mono text-xs text-zinc-500">{operation.path}</span>
          </div>
        </div>
        <div className="flex gap-1.5">
          <Button type="button" variant="ghost" size="icon" onClick={reset} className="h-8 w-8 text-zinc-400">
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Button
            type="button"
            size="sm"
            onClick={run}
            disabled={isRunning}
            className="gap-1.5 bg-violet-600 shadow-[0_0_24px_-6px_rgba(139,92,246,0.6)] hover:bg-violet-500"
          >
            <Play className="h-3.5 w-3.5" />
            {isRunning ? "Enviando…" : "Executar"}
          </Button>
          </motion.div>
        </div>
      </div>

      <Tabs value={mainTab} onValueChange={(v) => setMainTab(v as "try" | "code")} className="flex min-h-0 flex-1 flex-col">
        <TabsList className="mx-4 mt-3 grid w-auto grid-cols-2 bg-zinc-900/80">
          <TabsTrigger value="try">Try It Out</TabsTrigger>
          <TabsTrigger value="code">Snippets</TabsTrigger>
        </TabsList>

        <TabsContent value="try" className="mt-0 flex min-h-0 flex-1 flex-col data-[state=inactive]:hidden">
          <ScrollArea className="flex-1 px-4">
            <div className="space-y-4 py-4">
              <Field label="Base URL">
                <Input
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="border-zinc-800 bg-zinc-950 font-mono text-xs"
                />
              </Field>
              <Field label="Bearer Token">
                <Input
                  value={bearerToken}
                  onChange={(e) => setBearerToken(e.target.value)}
                  placeholder="eyJhbGciOi…"
                  className="border-zinc-800 bg-zinc-950 font-mono text-xs"
                />
              </Field>
              {pathParamDefs.length > 0 ? (
                <ParamFields title="Path" params={pathParamDefs} values={pathParams} onChange={setPathParams} />
              ) : null}
              {queryParamDefs.length > 0 ? (
                <ParamFields title="Query" params={queryParamDefs} values={queryParams} onChange={setQueryParams} />
              ) : null}
              <Separator className="bg-zinc-800" />
              <Field label={`Body (${operation.requestBody?.contentType ?? "application/json"})`}>
                <Textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="min-h-[120px] border-zinc-800 bg-zinc-950 font-mono text-xs"
                />
              </Field>
            </div>
          </ScrollArea>
          <div className="border-t border-zinc-800/80 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">Response</p>
            <ResponseView response={response} isRunning={isRunning} />
          </div>
        </TabsContent>

        <TabsContent value="code" className="mt-0 flex min-h-0 flex-1 flex-col data-[state=inactive]:hidden">
          <div className="flex gap-1 border-b border-zinc-800/80 px-4 py-2">
            {SNIPPET_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSnippetLang(tab.id)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition",
                  snippetLang === tab.id ? "bg-violet-600/20 text-violet-200" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <ScrollArea className="flex-1 p-4">
            <CodeBlock code={snippet} language={snippetLang} />
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-zinc-500">{label}</Label>
      {children}
    </div>
  );
}

function ParamFields({
  title,
  params,
  values,
  onChange
}: {
  title: string;
  params: OperationParameter[];
  values: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
}) {
  return (
    <section className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{title}</p>
      {params.map((p) => (
        <Field key={`${p.in}:${p.name}`} label={p.name + (p.required ? " *" : "")}>
          <Input
            value={values[p.name] ?? ""}
            onChange={(e) => onChange({ ...values, [p.name]: e.target.value })}
            placeholder={p.example !== undefined ? String(p.example) : undefined}
            className="border-zinc-800 bg-zinc-950 font-mono text-xs"
          />
        </Field>
      ))}
    </section>
  );
}

function ResponseView({ response, isRunning }: { response: ProxyResponse | null; isRunning: boolean }) {
  if (isRunning) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-2 rounded-lg border border-zinc-800 bg-zinc-950/80 p-4"
      >
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </motion.div>
    );
  }

  if (!response) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-lg border border-dashed border-zinc-800 p-6 text-center text-xs text-zinc-600"
      >
        Execute uma request para ver a resposta JSON formatada.
      </motion.div>
    );
  }

  if (!response.ok) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300"
      >
        {response.error}
      </motion.div>
    );
  }

  const bodyText =
    response.bodyType === "json" ? JSON.stringify(response.body, null, 2) : String(response.body);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={response.status}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-lg border border-zinc-800 bg-[#0a0a0c]"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
          <span className={cn("text-xs font-medium", response.status < 400 ? "text-emerald-400" : "text-amber-400")}>
            HTTP {response.status} {response.statusText}
          </span>
          <span className="text-[10px] uppercase text-zinc-600">{response.bodyType}</span>
        </div>
        <pre className="max-h-64 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-300">{bodyText}</pre>
      </motion.div>
    </AnimatePresence>
  );
}

function methodToBadge(method: OperationDetails["method"]) {
  switch (method) {
    case "get":
      return "success";
    case "post":
      return "info";
    case "delete":
      return "destructive";
    case "put":
    case "patch":
      return "warning";
    default:
      return "secondary";
  }
}

function initialBody(operation: OperationDetails) {
  if (!operation.requestBody) return "";
  const example = operation.requestBody.example ?? operation.requestBody.schema;
  if (example === undefined) return "";
  try {
    return JSON.stringify(example, null, 2);
  } catch {
    return String(example);
  }
}

function fillPath(pathTemplate: string, params: Record<string, string>) {
  return pathTemplate.replace(/\{([^}]+)\}/g, (_m, key: string) => encodeURIComponent(params[key] ?? `{${key}}`));
}

function parseBody(bodyText: string, contentType: string) {
  const trimmed = bodyText.trim();
  if (!trimmed) return undefined;
  if (contentType.includes("application/json")) return JSON.parse(trimmed);
  return trimmed;
}
