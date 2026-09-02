import React, { useCallback, useRef } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import CursorGlow from "./components/CursorGlow.jsx";
import useActiveSection from "./hooks/useActiveSection.js";

export default function App() {
  const sectionRefs = useRef({});
  const activeTab = useActiveSection(sectionRefs, "hero");

  const registerSection = useCallback(
    (id) => (node) => {
      if (node) sectionRefs.current[id] = node;
    },
    []
  );

  const scrollTo = (id) => {
    const node = sectionRefs.current[id];
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen bg-ink font-sans text-white">
      <ScrollProgress />
      <CursorGlow />

      <Nav activeTab={activeTab} onTabClick={scrollTo} />
      <Hero ref={registerSection("hero")} />
      <About ref={registerSection("about")} />
      <Projects ref={registerSection("projects")} />
      <Skills ref={registerSection("skills")} />
      <Contact ref={registerSection("contact")} />
      <Footer />
    </div>
  );
}
