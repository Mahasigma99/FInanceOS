# FinanceOS

A modern, premium finance dashboard SaaS — built as a frontend portfolio piece.

> **Frontend-only.** No backend, no database. All data is mock data driven by
> client state. The focus is on UX, design system quality, and architecture.

## Tech stack

- **Next.js** (App Router, React 19)
- **TypeScript** (strict)
- **Tailwind CSS v4** + **tw-animate-css**
- **shadcn/ui** primitives (hand-built on Radix UI)
- **Motion** (Framer Motion)
- **Lucide** icons
- **Zustand** (state, optional)
- **Recharts** (charts, future steps)
- **next-themes** (dark-first theming)

## Design system

- Dark mode first, with a deep cool-black background and a vivid emerald accent.
- OKLCH color palette with full `light` + `dark` token sets.
- Premium soft / elevated / glow shadows.
- Semi-glassmorphism (`.glass`, `.glass-strong`).
- Tabular-numerics utility (`.font-numeric`) for finance values.
- Reduced-motion friendly.

## Folder structure

```
src/
├── app/
│   ├── (dashboard)/        # route group — pages get the shell automatically
│   │   ├── layout.tsx
│   │   └── page.tsx        # /
│   ├── globals.css         # design tokens + base styles + utilities
│   └── layout.tsx          # root layout (fonts, theme provider, metadata)
├── components/
│   ├── ui/                 # primitives (Button, Card, Sheet, Tooltip, …)
│   ├── layout/             # Sidebar, Navbar, MobileNav, DashboardShell, ThemeToggle
│   ├── shared/             # Logo, IconBadge, GradientBlur, PageHeader
│   └── icons/              # custom svg icons (future)
├── config/
│   ├── navigation.ts       # sidebar source of truth
│   └── site.ts             # brand metadata
├── data/                   # mock fixtures (future)
├── features/               # feature modules (future: transactions, cards, …)
├── hooks/
│   └── use-active-path.ts
├── lib/
│   ├── animations.ts       # motion variants + easings
│   └── utils.ts            # cn + currency / number / percent formatters
├── store/                  # zustand stores (future)
├── styles/                 # additional css (future)
└── types/                  # shared types
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to see the dashboard shell.

## Deployment

This project is configured for deployment on Vercel.
