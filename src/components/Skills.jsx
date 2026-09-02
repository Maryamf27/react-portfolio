import React, { forwardRef } from "react";
import { motion } from "framer-motion";
import { GitBranch } from "lucide-react";
import { SKILL_GROUPS } from "../data/profile.js";

const GROUP_ACCENTS = ["text-violet", "text-fuchsia", "text-indigo", "text-pink"];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const groupVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};
const tagContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};
const tagVariant = {
  hidden: { opacity: 0, scale: 0.5, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 400, damping: 18 },
  },
};

const Skills = forwardRef(function Skills(_, ref) {
  return (
    <section
      id="skills"
      ref={ref}
      data-section-id="skills"
      className="mx-auto max-w-[880px] border-b border-border px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-7 font-mono text-[13px] text-fuchsia"
      >
        <span className="text-violet">// </span>skills
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {SKILL_GROUPS.map((group, gi) => (
          <motion.div
            variants={groupVariant}
            whileHover={{ y: -4 }}
            key={group.path}
            className="rounded-xl border border-border bg-panel p-5 shadow-[0_0_0_0_rgba(232,121,249,0)] transition-shadow duration-300 hover:shadow-[0_0_30px_-8px_rgba(232,121,249,0.35)]"
          >
            <div className={`mb-3 font-mono text-[12.5px] ${GROUP_ACCENTS[gi % GROUP_ACCENTS.length]}`}>
              <GitBranch size={12} className="mr-1.5 inline-block -translate-y-[1px]" />
              {group.path}
            </div>
            <motion.div
              variants={tagContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {group.items.map((skillItem) => (
                <motion.span
                  variants={tagVariant}
                  whileHover={{ scale: 1.1, rotate: -3 }}
                  key={skillItem}
                  className="rounded-full border border-border bg-panel2 px-[10px] py-1 font-mono text-[12.5px] text-white"
                >
                  {skillItem}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
});

export default Skills;
