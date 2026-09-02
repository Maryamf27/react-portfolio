import React, { forwardRef } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { PROFILE } from "../data/profile.js";

const LINKS = [
  { icon: Mail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Github, label: "github.com/maryamfatima", href: PROFILE.github },
  { icon: Linkedin, label: "linkedin.com/in/maryamfatima", href: PROFILE.linkedin },
  { icon: Send, label: "Send a message", href: `mailto:${PROFILE.email}` },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 320, damping: 24 } },
};

const Contact = forwardRef(function Contact(_, ref) {
  return (
    <section
      id="contact"
      ref={ref}
      data-section-id="contact"
      className="mx-auto max-w-[880px] px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-7 font-mono text-[13px] text-fuchsia"
      >
        <span className="text-violet">// </span>contact
      </motion.div>

      {/* spinning gradient border, built with a padding wrapper */}
      <div className="relative overflow-hidden rounded-xl p-[2px]">
        <div className="absolute inset-0 animate-spin-slow bg-gradient-conic opacity-80" />
        <div className="relative rounded-[10px] bg-panel px-7 py-7 sm:px-8">
          <div className="mb-5 font-mono text-sm text-fuchsia">
            <span className="text-violet">~/maryam</span> $ open --channel
          </div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-3"
          >
            {LINKS.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                variants={item}
                whileHover={{ x: 6, backgroundColor: "rgba(139,92,246,0.12)" }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-2.5 rounded-md border border-transparent px-3 py-2.5 text-[15px] text-white transition-colors duration-150 hover:border-border"
              >
                <motion.span whileHover={{ rotate: -12, scale: 1.2 }}>
                  <Icon size={17} className="shrink-0 text-fuchsia" />
                </motion.span>
                {label}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default Contact;
