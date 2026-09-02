import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/profile.js";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="px-6 py-8 text-center font-mono text-[12px] text-muted"
    >
      ©{" "}
      <span className="bg-gradient-brand bg-clip-text font-semibold text-transparent">
        {new Date().getFullYear()} {PROFILE.name}
      </span>{" "}
      · built with React, Vite &amp; framer-motion
    </motion.footer>
  );
}
