# DP World Djen Djen — Yard Operations

A web app for managing **container terminal yard operations** (not software/Docker containers) at DP World Djen Djen: who is working which shift, which trucks are currently being loaded, and the 12 yard operation types from the class diagram.

Everything currently runs on sample data stored in plain TypeScript files. There is no database or backend yet, so you can edit the data by hand.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The default screen is the yard overview; `/login` is the demo sign-in screen.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run lint` | Check code style / common mistakes |
| `npm run typecheck` | Check TypeScript types |
| `npm run format` | Format files with Prettier |

## Where things live

### Routes (the URLs)

| File | URL | Purpose |
| --- | --- | --- |
| `app/layout.tsx` | all | Root HTML, fonts, theme, and login session provider |
| `app/(dashboard)/layout.tsx` | all except `/login` | Sidebar + top header shell |
| `app/(dashboard)/page.tsx` | `/` | Yard overview (default screen) |
| `app/(dashboard)/operations/[operation]/page.tsx` | `/operations/<name>` | One page that serves all 12 operations, e.g. `/operations/lift_on` |
| `app/(auth)/login/page.tsx` | `/login` | Standalone sign-in screen (no sidebar) |
| `proxy.ts` | all | Sends you to `/login` when you are not signed in |

The folders `(dashboard)` and `(auth)` are **route groups**: they organize files but are not part of the URL.

### Data and configuration (`lib/`)

| File | Edit this when… |
| --- | --- |
| `lib/operations.ts` | You want to add/rename an operation code, or change how URLs are built |
| `lib/operation-catalog.ts` | You want to change an operation's title, icon, description, sidebar group, or form fields |
| `lib/yard-data.ts` | You want to edit sample operation records, crew roster, yard blocks, shifts, engines, or users |
| `lib/types.ts` | You want to change the shape of a record (data fields) |
| `lib/yard-queries.ts` | You want to change how active/queued/in-progress records are counted or filtered |
| `lib/navigation.ts` | You want to change the sidebar groups or links |
| `lib/session.ts` | You want to change the demo login / stored user |
| `lib/session-cookie.ts` | You want to rename the cookie used by the login gate |
| `lib/format.ts` | You want to change avatar initials or how detail fields are joined |
| `lib/utils.ts` | `cn()` helper used by shadcn components |

### Screen components (`components/`)

| File | What it renders |
| --- | --- |
| `components/app-sidebar.tsx` | Sidebar: logo, operation links, yard status |
| `components/sidebar-user-menu.tsx` | Signed-in user, permissions count, Sign out |
| `components/app-header.tsx` | Top bar with breadcrumb and yard/shift badge |
| `components/brand.tsx` | DP World Djen Djen monogram used by sidebar and login |
| `components/login-form.tsx` | Demo sign-in form |
| `components/auth-provider.tsx` | Makes the signed-in user available to components |
| `components/operation-screen.tsx` | Heading + new-form toggle for an operation page |
| `components/operation-new-form.tsx` | "New operation" form built from the catalog |
| `components/operation-queue-table.tsx` | Status tabs and work queue table |
| `components/operation-status-badge.tsx` | In progress / Queued / Completed pill |
| `components/shift-roster.tsx` | "Who's working the shift" with Shift A/B/C tabs |
| `components/overview/*` | One file per section of the overview page |
| `components/ui/*` | Generated shadcn/ui building blocks — see note below |
| `components/theme-provider.tsx` | Light/dark theme and the `D` keyboard shortcut |

The DP World Djen Djen logo lives in `public/`: `dp-world-logo.png` (dark lettering for light mode) and `dp-world-logo-dark.png` (white lettering for dark mode). `components/brand.tsx` shows the right one on `/login` and in the sidebar.

`components/ui/*` and `hooks/use-mobile.ts` come from shadcn. To add a new UI building block, run `npx shadcn add <name>` rather than editing those files by hand.

## Common edits

**Change an operation's name, icon, or form fields**
Edit `lib/operation-catalog.ts`. Each operation has one entry with its title, description, icon, sidebar group, and `fields`. Shared fields (container, truck plate, yard slot, etc.) are defined near the top of the file.

**Add or edit a sample operation record**
Edit `sampleOperations` in `lib/yard-data.ts`. Every record is a plain object with an `id`, `date`, `operation`, `reference`, `details`, `operator`, `status`, and `started` time. There is no generated or hidden data.

**Add a brand-new operation type**
1. Add the code to the `Operation` enum in `lib/operations.ts`.
2. Add its entry to `operationCatalog` in `lib/operation-catalog.ts` (TypeScript will point you here if you forget).
3. Optionally add sample records to `lib/yard-data.ts`.
The sidebar link, lowercase URL, overview tile, and queue page all appear automatically.

**Change who is on shift or block occupancy**
Edit `shiftRoster` and `yardBlocks` in `lib/yard-data.ts`.

**Change the login screen**
`components/login-form.tsx` handles the form; `lib/session.ts` creates and stores the demo user and sets a session cookie. `proxy.ts` blocks all dashboard URLs when that cookie is missing and sends you to `/login` (remembering the page you asked for); `components/require-auth.tsx` checks the stored user in the browser as a second guard. Any credentials currently work, and the user's name/email appear in the sidebar footer. Sign out clears the session and returns to `/login`.

**Connect a real backend later**
Replace the exported sample arrays in `lib/yard-data.ts` and the storage functions in `lib/session.ts` with API calls. The rest of the app reads from those files, so the screens do not need to be rewritten.

## Notes

- New operation records added through the forms are kept in browser memory only; refreshing the page brings back the sample data.
- The `Operation` enum keeps the exact spellings from the class diagram, including `MOVE_FLOATING` and `CANCLE_PREVIOUS`. Only the URLs are lowercased (e.g. `/operations/lift_on`).
