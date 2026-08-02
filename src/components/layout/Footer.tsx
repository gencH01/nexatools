import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--muted))]/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <Logo className="opacity-90" />
        <p className="text-center text-sm text-[hsl(var(--muted-foreground))]">
          © {year} NexaTools. Built for builders — more utilities on the way.
        </p>
      </div>
    </footer>
  );
}
