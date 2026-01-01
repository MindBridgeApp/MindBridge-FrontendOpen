# MindBridge UI Bundle (Open Source)

This folder is an extractable, presentation-only UI bundle from MindBridge.

- Official site: [themindbridge.app](https://themindbridge.app)

## Scope

Included:
- Stateless UI components (chat UI building blocks, session visualization UI)
- Minimal UI primitives (button, card, badge, avatar, textarea)
- Styling utilities (`cn`) and Tailwind theme config

Not included:
- Any server code, APIs, prompts, orchestration, classifiers, thresholds, or derived-data logic
- Any API calls, analytics calls, or business rules

## Folder layout

- `components/`
  - `chat/` — chat UI building blocks
  - `session/` — session visualization / wellness UI building blocks
  - `ui/` — minimal UI primitives
- `lib/utils/` — small shared utilities

## Quick start (Next.js)

This bundle expects a Next.js + Tailwind environment and a `@/*` path alias.

Dependencies commonly needed by the copied components:
- `react`, `react-dom`, `next`
- `tailwindcss`, `@tailwindcss/postcss`
- `clsx`, `tailwind-merge`
- `framer-motion`
- `@radix-ui/react-icons`
- `date-fns`

## Safety & IP boundary

This bundle intentionally excludes anything that would reveal how MindBridge:
- classifies risk
- performs safety escalation
- orchestrates sessions
- designs prompt templates
- derives meaning from user input

## License

MIT License with Defensive Patent Termination — see `LICENSE`.

