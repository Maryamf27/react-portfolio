import React, { forwardRef } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";
import { PROJECTS } from "../data/profile.js";

const Projects = forwardRef(function Projects(_, ref) {
  return (
    <section
      id="projects"
      ref={ref}
      data-section-id="projects"
      className="mx-auto max-w-[880px] border-b border-border px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-7 font-mono text-[13px] text-fuchsia"
      >
        <span className="text-violet">// </span>projects
      </motion.div>

      <div>
        {PROJECTS.map((project, i) => (
          <ProjectCard project={project} index={i} key={project.name} />
        ))}
      </div>
    </section>
  );
});

export default Projects;
