import { ToolsSection } from "@/components/home/ToolsSection";
import { Hero } from "@/components/home/Hero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ToolsSection />
      </main>
      <Footer />
    </div>
  );
}
