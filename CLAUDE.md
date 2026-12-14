# Agent instructions: ELIWAIT Technologies website

All docs named below are in `docs/`. The approved page designs are the screenshots in `design/`. This file is a copy of `docs/Agent.md`: change both together.

@AGENTS.md

Instructions for AI coding agents (Claude Code, Cursor, v0 and similar) working on this repository. Read this file first. Copy it to `AGENTS.md` or `CLAUDE.md` in the repo root so agents load it automatically.

## What this project is

A marketing website for ELIWAIT Technologies, a business automation and digital solutions company for small and medium businesses. Static pages plus one form endpoint. See `prd.md` for scope.

## Read before you change anything

| Task | Read |
|---|---|
| Any UI work | `Design.md` |
| Structure, new files | `Architecture.md` |
| Form, API, leads | `API.md`, `Database.md` |
| Third-party services | `Integration.md` |
| What to build next | `Plan.md`, `Feature.md` |

## Rules

1. **Stack is fixed:** Next.js App Router, TypeScript, Tailwind. Don't add a framework, UI kit or state library.
2. **Use the brand tokens only.** Colours, fonts and spacing come from `Design.md`. No new colours, no gradients, no emoji.
3. **Signal Orange (#FF4D17) is for actions and speed only.** Small orange text uses Ember (#C2360A).
4. **Copy lives in `content/*.ts`.** Don't hard-code page text inside components.
5. **Never invent content:** no fake clients, testimonials, numbers, awards or team members. Use a clearly marked placeholder such as `[CLIENT QUOTE]`.
6. **Mobile first.** Check every change at 360 px wide.
7. **Accessibility is required:** semantic HTML, labels on inputs, alt text, visible focus, contrast AA.
8. **Secrets stay on the server.** Only variables prefixed `NEXT_PUBLIC_` may reach the browser. Never commit `.env.local`.
9. **Keep it small.** Prefer the platform and existing components over new dependencies.
10. **Every change passes** `npm run lint`, `npm run typecheck` and `npm test` before it's done.

## Commands

```bash
npm run dev        # local site on http://localhost:3000
npm run lint
npm run typecheck
npm test           # Vitest unit tests
npm run test:e2e   # Playwright end-to-end tests
npm run build
```

## Naming

- Components: `PascalCase.tsx` in `components/`
- Content files: `camelCase.ts` in `content/`
- Routes: lowercase folder names (`/solutions`, `/industries`)
- Company name in copy: **ELIWAIT Technologies** (first mention), then **ELIWAIT**. Never "Elevate". The wordmark itself is lowercase "eliwait".

## Definition of done

- Matches `Design.md` on phone and desktop
- Lighthouse mobile scores of 90+ on the changed page
- Tests added or updated for logic changes
- No console errors
- Docs updated if behaviour changed
