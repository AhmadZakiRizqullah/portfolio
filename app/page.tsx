import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SectionMotion from "./components/SectionMotion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:text-paper focus:px-4 focus:py-3 focus:text-sm focus:font-semibold"
      >
        Langsung ke konten
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <SectionMotion />
    </div>
  );
}
