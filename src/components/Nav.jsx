import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TABS } from "../data/profile.js";

export default function Nav({ activeTab, onTabClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleTabClick = (id) => {
    onTabClick(id);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-panel2/80 backdrop-blur-md"
      >
        {/* Logo / brand — always visible */}
        <div className="flex items-center gap-2 border-r border-border px-4 py-3 font-mono text-[13px] font-semibold text-white shrink-0">
          <span className="bg-gradient-brand bg-clip-text text-transparent">MF</span>
          <span className="hidden text-muted sm:inline">/ portfolio</span>
        </div>

        {/* Desktop tabs */}
        <div className="hidden flex-1 sm:flex">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap border-r border-border px-4 py-3 font-mono text-[13px] transition-colors duration-150 ${
                  isActive ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-dot"
                    className="h-1.5 w-1.5 rounded-full bg-fuchsia shadow-[0_0_10px_#f59e0b]"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-gradient-brand"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Hamburger button — mobile only */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex sm:hidden items-center justify-center p-3 text-muted hover:text-white transition-colors"
        >
          <span className="flex flex-col gap-[5px]">
            <span
              className={`block h-[2px] w-5 rounded bg-current transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2px] w-5 rounded bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-[2px] w-5 rounded bg-current transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </motion.nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="sticky top-[53px] z-30 flex flex-col border-b border-border bg-panel2/95 backdrop-blur-md sm:hidden"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative flex items-center gap-2 border-b border-border/50 px-6 py-3 font-mono text-[13px] text-left transition-colors duration-150 ${
                    isActive ? "text-white" : "text-muted"
                  }`}
                >
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-fuchsia shadow-[0_0_8px_#e879f9]" />
                  )}
                  {tab.label}
                  {isActive && (
                    <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-brand" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
