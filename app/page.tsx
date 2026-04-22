import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import ResearchInterests from "@/components/ResearchInterests";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-6 pb-24 pt-8">
      <Hero />
      <Projects />
      <ResearchInterests />
      <Skills />
      <Contact />
    </main>
  );
}
