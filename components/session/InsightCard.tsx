"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface InsightCardProps {
  insight: string;
  index?: number;
  onBookmark?: () => void;
  isBookmarked?: boolean;
  category?: string;
  className?: string;
}

// Categorize insights for visual distinction
function getInsightStyle(insight: string, category?: string): {
  bg: string;
  border: string;
  icon: string;
  iconColor: string;
} {
  const lowerText = (insight + (category || "")).toLowerCase();
  
  if (lowerText.includes("strength") || lowerText.includes("proud") || lowerText.includes("capable")) {
    return { bg: "bg-green-50", border: "border-green-200", icon: "💪", iconColor: "text-green-600" };
  }
  if (lowerText.includes("pattern") || lowerText.includes("realize") || lowerText.includes("notice")) {
    return { bg: "bg-amber-50", border: "border-amber-200", icon: "💡", iconColor: "text-amber-600" };
  }
  if (lowerText.includes("feel") || lowerText.includes("emotion") || lowerText.includes("connect")) {
    return { bg: "bg-rose-50", border: "border-rose-200", icon: "❤️", iconColor: "text-rose-600" };
  }
  if (lowerText.includes("learn") || lowerText.includes("understand") || lowerText.includes("grow")) {
    return { bg: "bg-blue-50", border: "border-blue-200", icon: "🌱", iconColor: "text-blue-600" };
  }
  return { bg: "bg-lavender-50", border: "border-lavender-200", icon: "✨", iconColor: "text-lavender-600" };
}

export function InsightCard({
  insight,
  index = 0,
  onBookmark,
  isBookmarked = false,
  category,
  className = "",
}: InsightCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const style = getInsightStyle(insight, category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-xl border-2 ${style.border} ${style.bg} p-4 transition-all hover:shadow-md ${className}`}
    >
      {/* Icon */}
      <span className="absolute -top-3 -left-2 text-2xl">{style.icon}</span>

      {/* Content */}
      <div className="pl-4">
        {category && (
          <span className={`text-xs font-medium ${style.iconColor}`}>
            {category}
          </span>
        )}
        <p className="text-sm leading-relaxed text-gray-700">
          {insight}
        </p>
      </div>

      {/* Bookmark button */}
      {onBookmark && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered || isBookmarked ? 1 : 0 }}
          onClick={onBookmark}
          className={`absolute top-2 right-2 rounded-lg p-1.5 transition-colors ${
            isBookmarked
              ? "text-amber-500"
              : "text-gray-400 hover:bg-white/50 hover:text-amber-500"
          }`}
          aria-label={isBookmarked ? "Bookmarked" : "Bookmark insight"}
        >
          <svg
            className="h-4 w-4"
            fill={isBookmarked ? "currentColor" : "none"}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </motion.button>
      )}
    </motion.div>
  );
}

/**
 * Grid of insight cards
 */
export function InsightCardGrid({
  insights,
  onBookmark,
  bookmarkedIds = [],
}: {
  insights: { id: string; text: string; category?: string }[];
  onBookmark?: (id: string) => void;
  bookmarkedIds?: string[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {insights.map((insight, index) => (
        <InsightCard
          key={insight.id}
          insight={insight.text}
          index={index}
          category={insight.category}
          isBookmarked={bookmarkedIds.includes(insight.id)}
          onBookmark={onBookmark ? () => onBookmark(insight.id) : undefined}
        />
      ))}
    </div>
  );
}

export default InsightCard;








