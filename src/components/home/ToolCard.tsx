import Link from "next/link";
import { ToolIcon } from "@/components/ui/ToolIcon";
import type { Tool } from "@/types/tool";

type ToolCardProps = {
  tool: Tool;
};

const statusLabel: Record<Tool["status"], string> = {
  live: "Available",
  beta: "Beta",
  "coming-soon": "Coming soon",
};

const statusClass: Record<Tool["status"], string> = {
  live: "bg-brand-500/15 text-brand-700 dark:text-brand-300",
  beta: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  "coming-soon": "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]",
};

export function ToolCard({ tool }: ToolCardProps) {
  const isAvailable = tool.status === "live" || tool.status === "beta";
  const inner = (
    <>
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
          <ToolIcon name={tool.icon} />
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass[tool.status]}`}
        >
          {statusLabel[tool.status]}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-[hsl(var(--card-foreground))]">{tool.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
        {tool.description}
      </p>
      {tool.href && (
        <p className="mt-4 font-mono text-xs text-brand-600/70 dark:text-brand-400/70">
          {tool.href}
        </p>
      )}
    </>
  );

  const cardClass =
    "group flex h-full flex-col rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm transition hover:border-brand-500/30 hover:shadow-md";

  if (isAvailable && tool.href) {
    return (
      <li>
        <Link href={tool.href} className={`${cardClass} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`}>
          {inner}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <article className={cardClass}>{inner}</article>
    </li>
  );
}
