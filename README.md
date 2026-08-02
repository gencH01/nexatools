# NexaTools

Modern developer utilities built with Next.js 15, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts


| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start dev server (Turbopack) |
| `npm run build` | Production build             |
| `npm run start` | Serve production build       |
| `npm run lint`  | Run ESLint                   |


## Project structure

```
src/
├── app/                 # App Router (pages, layout, global styles)
├── components/
│   ├── home/            # Homepage sections
│   ├── layout/          # Header, Footer
│   ├── providers/       # Client providers (theme)
│   └── ui/              # Reusable UI pieces
├── lib/
│   └── tools.ts         # Tool registry — add new tools here
└── types/
    └── tool.ts          # Shared Tool types
```



## Adding a tool later

1. Register the tool in `src/lib/tools.ts` and set `status` to `"live"`.
2. Add a route under `src/app/tools/<slug>/page.tsx`.
3. Link from the homepage or a future tools index as needed.



## Theme

# Light and dark mode use `next-themes` with the `class` strategy on `<html>`.





