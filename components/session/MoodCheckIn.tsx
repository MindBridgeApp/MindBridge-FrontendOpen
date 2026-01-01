"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MoodCheckInProps {
  onComplete: (data: { mood: number; energy: number; notes?: string }) => void;
  onSkip?: () => void;
  showNotes?: boolean;
}

const MOOD_OPTIONS = [
  { value: 1, emoji: "😔", label: "Very Low", color: "bg-red-100 border-red-300 text-red-700" },
  { value: 2, emoji: "😕", label: "Low", color: "bg-orange-100 border-orange-300 text-orange-700" },
  { value: 3, emoji: "😐", label: "Neutral", color: "bg-yellow-100 border-yellow-300 text-yellow-700" },
  { value: 4, emoji: "🙂", label: "Good", color: "bg-green-100 border-green-300 text-green-700" },
  { value: 5, emoji: "😊", label: "Great", color: "bg-emerald-100 border-emerald-300 text-emerald-700" },
];

const ENERGY_OPTIONS = [
  { value: 1, emoji: "🔋", label: "Depleted", bars: 1 },
  { value: 2, emoji: "🔋", label: "Low", bars: 2 },
  { value: 3, emoji: "🔋", label: "Moderate", bars: 3 },
  { value: 4, emoji: "🔋", label: "Good", bars: 4 },
  { value: 5, emoji: "🔋", label: "Energized", bars: 5 },
];

export function MoodCheckIn({ onComplete, onSkip, showNotes = false }: MoodCheckInProps) {
  const [step, setStep] = useState<"mood" | "energy" | "notes">("mood");
  const [mood, setMood] = useState<number | null>(null);
  const [energy, setEnergy] = useState<number | null>(null);
  const [notes, setNotes] = useState("");

  const handleMoodSelect = (value: number) => {
    setMood(value);
    setTimeout(() => setStep("energy"), 300);
  };

  const handleEnergySelect = (value: number) => {
    setEnergy(value);
    if (showNotes) {
      setTimeout(() => setStep("notes"), 300);
    } else {
      setTimeout(() => {
        onComplete({ mood: mood!, energy: value });
      }, 300);
    }
  };

  const handleComplete = () => {
    if (mood && energy) {
      onComplete({ mood, energy, notes: notes || undefined });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {/* Mood Selection */}
        {step === "mood" && (
          <motion.div
            key="mood"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <h3 className="mb-2 text-xl font-semibold text-gray-900">How are you feeling?</h3>
            <p className="mb-6 text-sm text-gray-500">Take a moment to check in with yourself</p>
            
            <div className="flex justify-center gap-3">
              {MOOD_OPTIONS.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => handleMoodSelect(option.value)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all ${
                    mood === option.value
                      ? option.color
                      : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-md"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-3xl">{option.emoji}</span>
                  <span className="text-xs font-medium">{option.label}</span>
                </motion.button>
              ))}
            </div>

            {onSkip && (
              <button
                onClick={onSkip}
                className="mt-6 text-sm text-gray-400 hover:text-gray-600"
              >
                Skip for now
              </button>
            )}
          </motion.div>
        )}

        {/* Energy Selection */}
        {step === "energy" && (
          <motion.div
            key="energy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="mb-4 flex justify-center">
              <span className="text-4xl">{MOOD_OPTIONS.find(m => m.value === mood)?.emoji}</span>
            </div>
            
            <h3 className="mb-2 text-xl font-semibold text-gray-900">How&apos;s your energy?</h3>
            <p className="mb-6 text-sm text-gray-500">Notice your physical and mental energy levels</p>
            
            <div className="flex justify-center gap-3">
              {ENERGY_OPTIONS.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => handleEnergySelect(option.value)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all ${
                    energy === option.value
                      ? "border-lavender-400 bg-lavender-50"
                      : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-md"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Energy bars */}
                  <div className="flex gap-0.5 h-8 items-end">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className={`w-2 rounded-sm transition-all ${
                          bar <= option.bars
                            ? energy === option.value
                              ? "bg-lavender-500"
                              : "bg-gray-400"
                            : "bg-gray-200"
                        }`}
                        style={{ height: `${bar * 5 + 5}px` }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium">{option.label}</span>
                </motion.button>
              ))}
            </div>

            <button
              onClick={() => setStep("mood")}
              className="mt-6 text-sm text-gray-400 hover:text-gray-600"
            >
              ← Back
            </button>
          </motion.div>
        )}

        {/* Notes (optional) */}
        {step === "notes" && showNotes && (
          <motion.div
            key="notes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="mb-4 flex justify-center gap-2">
              <span className="text-3xl">{MOOD_OPTIONS.find(m => m.value === mood)?.emoji}</span>
              <div className="flex gap-0.5 items-end">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <div
                    key={bar}
                    className={`w-1.5 rounded-sm ${
                      bar <= (energy || 0) ? "bg-lavender-500" : "bg-gray-200"
                    }`}
                    style={{ height: `${bar * 4 + 4}px` }}
                  />
                ))}
              </div>
            </div>
            
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Anything else on your mind?</h3>
            <p className="mb-6 text-sm text-gray-500">Optional - share what&apos;s present for you</p>
            
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's on your mind right now..."
              className="w-full rounded-xl border-2 border-gray-100 p-4 text-sm focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
              rows={3}
            />

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setStep("energy")}
                className="flex-1 rounded-xl border-2 border-gray-100 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                ← Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 rounded-xl bg-gradient-to-r from-lavender-500 to-lavender-600 py-3 text-sm font-semibold text-white shadow-lg shadow-lavender-200"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Compact mood check-in for inline use
 */
export function QuickMoodCheckIn({ 
  onSelect,
  selected,
}: { 
  onSelect: (mood: number) => void;
  selected?: number;
}) {
  return (
    <div className="flex gap-2">
      {MOOD_OPTIONS.map((option) => (
        <button
          key={option.value}
          onClick={() => onSelect(option.value)}
          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-xl transition-all ${
            selected === option.value
              ? option.color
              : "border-gray-100 bg-white hover:border-gray-200"
          }`}
          title={option.label}
        >
          {option.emoji}
        </button>
      ))}
    </div>
  );
}

export default MoodCheckIn;








