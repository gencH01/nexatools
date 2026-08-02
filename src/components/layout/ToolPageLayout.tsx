import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

type ToolPageLayoutProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function ToolPageLayout({ title, description, children }: ToolPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(51,161,255,0.14),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(51,161,255,0.08),transparent)]"
            aria-hidden
          />
          <div className="mx-auto max-w-4xl">
            <Link
              href="/#tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[hsl(var(--muted-foreground))] transition hover:text-brand-600 dark:hover:text-brand-400"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              All tools
            </Link>
            <header className="mt-6 max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
              <p className="mt-3 text-lg text-[hsl(var(--muted-foreground))]">{description}</p>
            </header>
            <div className="mt-10">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
