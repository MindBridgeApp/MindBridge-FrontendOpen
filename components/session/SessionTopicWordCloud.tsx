"use client";

import React, { useState, useMemo, useId } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
import { SESSION_TOPIC_LEXICON, shuffleLexicon } from "./sessionTopicLexicon";

export interface SessionTopicWordCloudProps {
  /** Word list to display. Defaults to the curated lexicon. */
  words?: string[];
  /** Optional weights (0.9–1.1 range recommended). Keys are words, values are weights. */
  weights?: Record<string, number>;
  /** Called when a word is selected. */
  onSelect: (word: string) => void;
  /** Whether the component is enabled. When false, renders nothing. */
  enabled?: boolean;
  /** Whether the cloud starts collapsed. */
  defaultCollapsed?: boolean;
  /** Additional CSS classes. */
  className?: string;
}

// Map clamped weight to font size class (subtle variance)
function getWeightClass(weight: number): string {
  // Clamp to 0.9–1.1 range
  const clamped = Math.max(0.9, Math.min(1.1, weight));
  if (clamped >= 1.07) return "text-base";
  if (clamped >= 1.03) return "text-sm";
  return "text-sm";
}

/**
 * Session Topic Word Cloud
 *
 * An optional, invitational UI element to help users initiate a session
 * without prescribing content or forcing selection.
 *
 * Core principles:
 * - NOT diagnostic
 * - Does NOT replace free-text entry
 * - Does NOT force selection
 * - Preserves user autonomy and emotional safety
 */
export function SessionTopicWordCloud({
  words = [...SESSION_TOPIC_LEXICON],
  weights = {},
  onSelect,
  enabled = true,
  defaultCollapsed = true,
  className = "",
}: SessionTopicWordCloudProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const headingId = useId();

  // Shuffle words once on mount (stable across re-renders unless words change)
  const shuffledWords = useMemo(() => shuffleLexicon(words), [words]);

  // Check reduced motion preference
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  if (!enabled) {
    return null;
  }

  const handleWordClick = (word: string) => {
    onSelect(word);
  };

  const toggleCollapse = () => {
    setIsCollapsed((prev) => !prev);
  };

  // Animation variants (only animate if reduced motion is off)
  const containerVariants: Variants | undefined = prefersReducedMotion
    ? undefined
    : {
        hidden: { opacity: 0, height: 0 },
        visible: {
          opacity: 1,
          height: "auto",
          transition: { duration: 0.3, ease: "easeOut" },
        },
        exit: {
          opacity: 0,
          height: 0,
          transition: { duration: 0.2, ease: "easeIn" },
        },
      };

  const wordVariants: Variants | undefined = prefersReducedMotion
    ? undefined
    : {
        hidden: { opacity: 0, scale: 0.95 },
        visible: (i: number) => ({
          opacity: 1,
          scale: 1,
          transition: { delay: i * 0.015, duration: 0.2 },
        }),
      };

  return (
    <div
      className={`rounded-xl border border-gray-100 bg-gray-50/50 ${className}`}
      role="region"
      aria-labelledby={headingId}
    >
      {/* Collapsible header */}
      <button
        type="button"
        onClick={toggleCollapse}
        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-gray-100/50"
        aria-expanded={!isCollapsed}
        aria-controls={`${headingId}-content`}
      >
        <span
          id={headingId}
          className="text-sm font-medium text-gray-600"
        >
          Need a starting point?
        </span>
        {isCollapsed ? (
          <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
        ) : (
          <ChevronUpIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
        )}
      </button>

      {/* Word cloud content */}
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            id={`${headingId}-content`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <p className="mb-3 text-xs text-gray-500">
                Tap any word to add it to your message. This is optional—feel free to type anything.
              </p>

              {/* Word cloud layout */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Topic suggestions"
              >
                {shuffledWords.map((word, index) => {
                  const weight = weights[word] ?? 1;
                  const sizeClass = getWeightClass(weight);

                  return (
                    <motion.button
                      key={word}
                      type="button"
                      custom={index}
                      variants={wordVariants}
                      initial="hidden"
                      animate="visible"
                      onClick={() => handleWordClick(word)}
                      className={`
                        rounded-full border border-gray-200 bg-white px-3 py-1.5
                        ${sizeClass} text-gray-700
                        transition-all duration-150
                        hover:border-lavender-300 hover:bg-lavender-50 hover:text-lavender-700
                        focus:outline-none focus:ring-2 focus:ring-lavender-200 focus:ring-offset-1
                        active:scale-95
                      `}
                      aria-label={`Add "${word}" to your message`}
                    >
                      {word}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SessionTopicWordCloud;

