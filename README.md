# StrokeAware Frontend — Next.js 15

The web UI for **StrokeAware**: a light, responsive, mobile-first site with
four pages, an AI chat assistant, and an experimental brain-image analysis tool.

| Page | Route | What it offers |
|------|-------|----------------|
| Home | `/` | Why stroke matters, FAST warning signs, emergency steps |
| Stroke Information | `/information` | Types of stroke, symptoms, risk factors, hospital journey, do/don't |
| Prevention & Recovery | `/prevention` | Risk-factor checklist, rehabilitation timeline, carer guidance |
| AI Assistant | `/assistant` | Plain-language chat + CT/MRI image analysis |

> ⚠️ Educational information only — **not a medical device, not a diagnosis**.
> Suspected stroke = call emergency services (**999** in Bangladesh) now.

This is one half of the platform; the API lives in
[`../backend/README.md`](../backend/README.md) and the project-wide overview in
[`../README.md`](../README.md).

---

## Requirements

| Component | Version |
|-----------|---------|
| Node.js | 18.18+ (20 LTS recommended) |
| npm | 9+ |
| OS | Linux, macOS or Windows |

---

## Quick start

```bash
cd frontend
npm install                          # install dependencies
cp .env.example .env                # Windows: copy .env.example .env
```

Then **start the backend first** (see `../backend/README.md`) and choose one:

```bash
npm run dev                         # development, hot reload -> http://localhost:3000
```

or the production build:

```bash
npm run build                       # production build (type-checks and lints too)
npm run start                       # production server -> http://localhost:3000
```

Open **http://localhost:3000**, then try the **AI Assistant** page — chat about
stroke, or drop a brain image (sample: `public/sample/ct-sample.png`).

### ⚠️ Never run `npm run dev` and `npm run start` at the same time

Both share the same `.next/` build folder. Running them together (or starting
one while the other is still running) clobbers the build — the site then loads
**unstyled** and stylesheets return `400`.

```bash
# wrong
npm run dev        # terminal 1
npm run start      # terminal 2  -> broken

# right: pick ONE
npm run dev
# or
npm run build && npm run start
```

If the page ever looks unstyled, stop both, run `rm -rf .next && npm run build`
(or just restart `npm run dev`), and start only one of them.

---

## Environment variables

Copy `.env.example` to `.env` (both are git-ignored):

```bash
cp .env.example .env
```

| Variable | Default | Purpose |
|----------|---------|---------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | base URL of the FastAPI backend |

```env
# .env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> **`NEXT_PUBLIC_*` values are inlined at build time.** Changing `.env` has no
> effect on an already-built app — rerun `npm run build` after editing
> (development mode picks it up on restart). For a deployed frontend, set the
> variable in the host's dashboard **before** building.

If the backend runs elsewhere, point at it:

```env
NEXT_PUBLIC_API_URL=http://192.168.1.50:8000
```

---

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Next.js dev server with hot reload (`http://localhost:3000`) |
| `npm run build` | production build (type-checks too) |
| `npm run start` | serve the production build |
| `npm run typecheck` | `tsc --noEmit` — type check without emitting |

---

## How it talks to the backend

The browser never sees the Groq key — all AI calls go through the FastAPI
service:

| UI action | Request |
|-----------|---------|
| Page load (assistant) | `GET /api/health` → shows the **Online / Not configured** status pill |
| Send a chat message | `POST /api/chat` (`messages`, optional analysis `context`) |
| Upload + analyse an image | `POST /api/predict` (`file`, `modality`, `include_gradcam`) with real upload progress |

Health-driven behaviour:

- **`chat_enabled: false`** → the status pill reads *Not configured* and chat
  sends surface a clear notice instead of failing silently.

Heat-map policy: the frontend **always** sends `includeGradcam=false` —
Grad-CAM never runs for browser traffic and the **Highlight overlay** tab stays
hidden. Analysis (result banner, confidence, context handoff) is unaffected.

Common error you'll see in the UI if the backend is down:

```
Cannot reach the server at http://localhost:8000. Make sure the backend is running (see README).
```

---

## Project structure

```
frontend/
├── app/
│   ├── page.tsx               # Home
│   ├── information/           # Stroke Information
│   ├── prevention/            # Prevention & Recovery
│   ├── assistant/             # AI Assistant (chat + image analysis)
│   ├── layout.tsx             # fonts, skip-link, header/footer shell
│   └── globals.css            # design system (tokens, components, responsive)
├── components/
│   ├── Header.tsx             # sticky nav + mobile menu
│   ├── Footer.tsx
│   ├── Ui.tsx                 # PageHead, Section, EmergencyBanner, notes
│   ├── AssistantApp.tsx       # chat + image analysis panel
│   ├── Dropzone.tsx           # drag & drop upload with progress
│   ├── Markdown.tsx           # safe chat markdown rendering
│   ├── HeroArt.tsx, Icons.tsx, PageShell.tsx
├── lib/
│   ├── api.ts                 # health / chat / predict client (XHR progress)
│   └── types.ts               # shared TypeScript types
├── public/
│   └── sample/ct-sample.png   # sample CT image for the demo
├── .env.example               # template (copy to .env)
├── package.json               # dev / build / start / typecheck
└── next.config.ts
```

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| "Cannot reach the server at …" | start the backend first: `../backend` → `./run_linux.sh`; check `curl http://localhost:8000/api/health` |
| Page loads but looks unstyled (CSS `400`) | dev and prod servers were running together — stop both, `rm -rf .next`, start only one (see warning above) |
| Changed `.env` but nothing happens | `NEXT_PUBLIC_*` is inlined at build time — rerun `npm run build` (dev: restart `npm run dev`) |
| Chat shows "Not configured" | set `GROQ_API_KEY` in `backend/.env` and restart the backend |
| Browser console CORS errors | add your frontend origin to `CORS_ORIGINS` in `backend/.env` and restart |
| Port 3000 already in use | `npm run dev -- -p 3001` (or `npm run start -- -p 3001`) |
| TS errors before running | `npm run typecheck` |

---

## Related docs

- [`../README.md`](../README.md) — full project overview, API reference, safety scope
- [`../backend/README.md`](../backend/README.md) — running the API, env vars, weights, Groq key
