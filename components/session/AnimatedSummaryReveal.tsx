"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SummarySection {
  title: string;
  content: string | string[];
  icon?: string;
  type?: "text" | "list" | "highlight";
}

interface AnimatedSummaryRevealProps {
  sections: SummarySection[];
  onComplete?: () => void;
  autoPlay?: boolean;
  delayBetweenSections?: number;
}

export function AnimatedSummaryReveal({
  sections,
  onComplete,
  autoPlay = true,
  delayBetweenSections = 800,
}: AnimatedSummaryRevealProps) {
  const [visibleSections, setVisibleSections] = useState<number>(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;

    if (visibleSections < sections.length) {
      const timer = setTimeout(() => {
        setVisibleSections((prev) => prev + 1);
      }, delayBetweenSections);
      return () => clearTimeout(timer);
    } else if (!isComplete) {
      setIsComplete(true);
      onComplete?.();
    }
  }, [visibleSections, sections.length, autoPlay, delayBetweenSections, isComplete, onComplete]);

  const revealAll = () => {
    setVisibleSections(sections.length);
    setIsComplete(true);
    onComplete?.();
  };

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {sections.slice(0, visibleSections).map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="rounded-2xl border-2 border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start gap-3">
              {section.icon && (
                <span className="text-2xl">{section.icon}</span>
              )}
              <div className="flex-1">
                <h3 className="mb-2 font-semibold text-gray-900">{section.title}</h3>
                
                {section.type === "list" && Array.isArray(section.content) ? (
                  <ul className="space-y-2">
                    {section.content.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender-400" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                ) : section.type === "highlight" ? (
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="rounded-xl border border-lavender-100 bg-lavender-50 p-4"
                  >
                    <p className="text-sm italic text-lavender-700">
                      &quot;{section.content}&quot;
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-sm leading-relaxed text-gray-600">
                    {section.content}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Skip to end button */}
      {visibleSections < sections.length && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center"
        >
          <button
            onClick={revealAll}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            Show all →
          </button>
        </motion.div>
      )}

      {/* Completion indicator */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <div className="flex items-center gap-2 text-green-600">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-medium">Summary Complete</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default AnimatedSummaryReveal;








