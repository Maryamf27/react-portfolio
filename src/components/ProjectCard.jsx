import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GitCommit, ArrowUpRight } from "lucide-react";

const TAG_COLORS = ["text-violet", "text-fuchsia", "text-indigo", "text-pink"];

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });
  const glowX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const [add, del] = project.stat.split(" ");

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ scale: 1.02 }}
      className="group relative mb-5 overflow-hidden rounded-xl border border-border bg-panel p-6"
    >
      {/* cursor-tracking glow inside the card */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-gradient-radial-glow opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ left: glowX, top: glowY, translateX: "-50%", translateY: "-50%" }}
      />

      <div className="relative grid grid-cols-[auto_1fr_auto] items-start gap-5">
        <motion.div whileHover={{ rotate: 20, scale: 1.15 }} transition={{ type: "spring", stiffness: 400 }}>
          <GitCommit size={18} className="mt-[3px] text-fuchsia" />
        </motion.div>

        <div>
          <div className="font-mono text-[16px] font-semibold text-white">{project.name}</div>
          <p className="mt-1.5 max-w-[56ch] text-[14.5px] text-muted">{project.desc}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((s, i) => (
              <span
                key={s}
                className={`rounded-full border border-border px-[9px] py-[2px] font-mono text-[11.5px] ${
                  TAG_COLORS[i % TAG_COLORS.length]
                }`}
              >
                {s}
              </span>
            ))}
          </div>
          <motion.a
            href={project.link}
            whileHover={{ x: 4 }}
            className="mt-2.5 inline-flex items-center gap-1 text-[13px] text-muted transition-colors duration-150 group-hover:text-fuchsia"
          >
            View project
            <ArrowUpRight size={13} />
          </motion.a>
        </div>

        <div className="text-right font-mono text-[12px]">
          <div className="text-fuchsia">{add}</div>
          <div className="text-indigo">{del}</div>
        </div>
      </div>
    </motion.div>
  );
}
