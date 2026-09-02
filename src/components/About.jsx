import React, { forwardRef } from "react";
import { motion } from "framer-motion";

const About = forwardRef(function About(_, ref) {
  return (
    <section
      id="about"
      ref={ref}
      data-section-id="about"
      className="mx-auto max-w-[880px] border-b border-border px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-7 font-mono text-[13px] text-fuchsia"
      >
        <span className="text-violet">// </span>about
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative max-w-[62ch] rounded-r-lg border-l-4 border-transparent bg-panel/40 py-5 pl-6"
        style={{ borderImage: "linear-gradient(180deg, #D4A017, #F59E0B, #B45309) 1" }}
      >
        <p className="text-[17px] text-white">
          I've spent the last several years working across the{" "}
          <span className="font-semibold text-fuchsia">MERN stack</span>, most
          recently focused on building full-featured web apps end to end — from
          MongoDB schema design to polished, responsive React interfaces. I like
          small, well-tested modules over clever abstractions, and I care a lot
          about the tools a team uses every day, because friction there compounds.
        </p>
        <p className="mt-4 text-[17px] text-white">
          Outside of shipping code, I write about backend architecture and enjoy
          mentoring developers moving from frontend into full-stack work.
        </p>
      </motion.div>
    </section>
  );
});

export default About;
