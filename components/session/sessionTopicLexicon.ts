/**
 * Session Topic Word Cloud — Default Lexicon
 *
 * A curated list of 70+ emotionally neutral, archetypal, and experiential words
 * designed for invitational, non-directive session starters.
 *
 * Guidelines followed:
 * - NO DSM terms or clinical diagnoses
 * - NO crisis or self-harm language
 * - NO prescriptive or moralizing words
 * - Themes are broad, exploratory, and ethically neutral
 */

export const SESSION_TOPIC_LEXICON: readonly string[] = [
  // Emotional landscape (non-pathologizing)
  "Pressure",
  "Calm",
  "Anger",
  "Gratitude",
  "Uncertainty",
  "Joy",
  "Frustration",
  "Relief",
  "Loneliness",
  "Hope",
  "Guilt",
  "Pride",
  "Sadness",
  "Contentment",
  "Overwhelm",
  "Peace",

  // Relational themes
  "Belonging",
  "Connection",
  "Boundaries",
  "Trust",
  "Conflict",
  "Intimacy",
  "Distance",
  "Support",
  "Family",
  "Friendship",
  "Community",
  "Solitude",

  // Self and identity
  "Identity",
  "Purpose",
  "Values",
  "Authenticity",
  "Self-worth",
  "Growth",
  "Change",
  "Acceptance",
  "Confidence",
  "Vulnerability",

  // Energy and motivation
  "Energy",
  "Motivation",
  "Rest",
  "Focus",
  "Exhaustion",
  "Drive",
  "Balance",
  "Momentum",

  // Life transitions and direction
  "Direction",
  "Transition",
  "Decisions",
  "Choices",
  "Commitment",
  "Letting go",
  "Moving on",
  "Beginnings",
  "Endings",

  // Patterns and behaviors
  "Avoidance",
  "Patterns",
  "Habits",
  "Reactions",
  "Control",
  "Freedom",
  "Resistance",
  "Flow",

  // Meaning and reflection
  "Meaning",
  "Reflection",
  "Clarity",
  "Confusion",
  "Curiosity",
  "Wonder",
  "Learning",
  "Understanding",

  // Body and presence
  "Body",
  "Breath",
  "Presence",
  "Stillness",
  "Movement",
  "Sensation",
] as const;

export type SessionTopicWord = (typeof SESSION_TOPIC_LEXICON)[number];

/**
 * Returns a shuffled copy of the lexicon.
 * Uses Fisher-Yates shuffle for uniform distribution.
 */
export function shuffleLexicon(words: readonly string[] = SESSION_TOPIC_LEXICON): string[] {
  const shuffled = [...words];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default SESSION_TOPIC_LEXICON;

