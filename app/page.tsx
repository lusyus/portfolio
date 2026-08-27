import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import CursorSpotlight from "@/components/CursorSpotlight";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "#070b14" }}>
      <CursorSpotlight />
      <Navbar />
      <Hero />
      {/* Divider */}
      <div className="divider-line mx-8 sm:mx-16" />
      <About />
      <div className="divider-line mx-8 sm:mx-16" />
      <Experience />
      <div className="divider-line mx-8 sm:mx-16" />
      <Projects />
      <div className="divider-line mx-8 sm:mx-16" />
      <Skills />
      <div className="divider-line mx-8 sm:mx-16" />
      <Education />
      <div className="divider-line mx-8 sm:mx-16" />
      <Certificates />
      <div className="divider-line mx-8 sm:mx-16" />
      <Contact />
    </main>
  );
}
