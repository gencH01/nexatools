import { getComingSoonTools, getLiveTools } from "@/lib/tools";
import { ToolCard } from "@/components/home/ToolCard";

export function ToolsSection() {
  const live = getLiveTools();
  const comingSoon = getComingSoonTools();

  return (
    <section id="tools" className="scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Tools</h2>
          <p className="mt-4 text-[hsl(var(--muted-foreground))]">
            Browser utilities that run locally — no accounts, no uploads to our servers.
          </p>
        </div>

        {live.length > 0 && (
          <div className="mt-12">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
              Available now
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {live.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </ul>
          </div>
        )}

        {comingSoon.length > 0 && (
          <div className={live.length > 0 ? "mt-14" : "mt-12"}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
              Coming soon
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {comingSoon.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
