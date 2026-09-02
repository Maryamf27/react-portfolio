import React, { forwardRef } from "react";
import { motion } from "framer-motion";
import useTypedLines from "../hooks/useTypedLines.js";
import { PROFILE, HERO_LINES } from "../data/profile.js";

const letterContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } },
};
const letter = {
  hidden: { opacity: 0, y: 18, rotate: -6 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 300, damping: 18 },
  },
};

const Hero = forwardRef(function Hero(_, ref) {
  const { rendered: heroLines, done: heroDone } = useTypedLines(HERO_LINES);
  const linesToShow = heroLines.length ? heroLines : [""];
  const nameLetters = PROFILE.name.split("");

  return (
    <section
      id="hero"
      ref={ref}
      data-section-id="hero"
      className="relative flex min-h-[calc(100vh-53px)] flex-col justify-center overflow-hidden border-b border-border"
    >
      <div className="relative mx-auto w-full max-w-[1080px] px-4 sm:px-6 lg:px-8">
        {/* Two-column layout: content left, avatar right */}
        <div className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:items-center lg:gap-16">

          {/* Left column */}
          <div className="w-full lg:flex-1">
            {/* Name + role */}
            <motion.p
              variants={letterContainer}
              initial="hidden"
              animate="visible"
              className="mb-4 flex flex-wrap font-mono text-sm text-muted"
            >
              {nameLetters.map((char, i) => (
                <motion.span
                  key={i}
                  variants={letter}
                  className="bg-gradient-brand bg-clip-text font-semibold text-transparent"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
              <motion.span variants={letter} className="ml-2 text-muted">
                · {PROFILE.role}
              </motion.span>
            </motion.p>

            {/* Code block with spinning ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="relative rounded-xl"
            >
              <div className="relative min-h-[168px] rounded-xl bg-panel px-4 py-7 font-mono text-[clamp(13px,2.2vw,18px)] sm:px-8">
                {linesToShow.map((line, i) => (
                  <div className="whitespace-pre text-white" key={i}>
                    {line}
                    {!heroDone && i === linesToShow.length - 1 ? (
                      <span className="ml-0.5 inline-block h-[1.1em] w-[9px] translate-y-[2px] animate-blink bg-fuchsia align-text-bottom" />
                    ) : null}
                  </div>
                ))}
                {heroDone ? (
                  <span className="ml-0.5 inline-block h-[1.1em] w-[9px] translate-y-[2px] animate-blink bg-fuchsia align-text-bottom" />
                ) : null}
              </div>
            </motion.div>

            {/* Blurb */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 max-w-[60ch] text-[clamp(14px,1.8vw,16px)] text-muted"
            >
              {PROFILE.blurb}
            </motion.p>

            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.95 }}
              className="mt-4 font-mono text-[13px] text-pink"
            >
              $ status --location "{PROFILE.location}"
            </motion.div>
          </div>

          {/* Right column — profile avatar */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            className="flex shrink-0 flex-col items-center gap-3 lg:w-[260px]"
          >
            {/* Gradient ring around avatar */}
            <div className="relative rounded-full p-[3px]" style={{ background: "linear-gradient(135deg,#D4A017,#F59E0B,#B45309)" }}>
              {/* Glow layer */}
              <div className="absolute inset-0 rounded-full blur-xl opacity-60" style={{ background: "linear-gradient(135deg,#D4A017,#F59E0B)" }} />
              {/* Avatar image — placeholder with initials fallback */}
              <div className="relative h-[180px] w-[180px] overflow-hidden rounded-full bg-panel2 sm:h-[210px] sm:w-[210px] lg:h-[240px] lg:w-[240px]">
                <img
                  src="https://api.dicebear.com/9.x/avataaars/svg?seed=MaryamFatima&backgroundColor=b6e3f4,c0aede,d1d4f9&style=circle"
                  alt="Maryam Fatima avatar"
                  className="h-full w-full object-cover"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
                {/* Initials fallback visible if img fails */}
                <span className="absolute inset-0 flex items-center justify-center font-mono text-5xl font-bold text-muted select-none">
                  MF
                </span>
              </div>
            </div>

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="flex items-center gap-2 rounded-full border border-border bg-panel2/70 px-4 py-1.5 font-mono text-xs text-muted backdrop-blur-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to work
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
});

export default Hero;
