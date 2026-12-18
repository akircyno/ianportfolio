# Ian Aquino Portfolio

Portfolio website monorepo with a Next.js App Router frontend and a Node.js/TypeScript backend.

## Structure

- `frontend` - Next.js, TypeScript, Tailwind CSS
- `backend` - Node.js, TypeScript

## Getting Started

Install dependencies in each app:

```bash
cd frontend
npm install

cd backend
npm install
```

Run the frontend:

```bash
cd frontend
npm run dev
```

Run the backend:

```bash
cd backend
npm run dev
```

## Creative portfolio
Video and graphic collections are defined in `frontend/lib/media-manifest.json`.
Media is in `frontend/public/media` so Vercel serves it without a separate backend.
Video files are requested only after a visitor opens a preview. The existing backend is not required for the portfolio page.

To recreate the web copies, install `ffmpeg-static` and `ffprobe-static` in a temporary tools folder, then run from the repository root:
```powershell
node scripts/prepare-media.cjs "<original media folder>" "<temporary tools folder>"
```
The script uses the existing frontend sharp dependency, preserves source proportions, and never overwrites originals. Curated project information lives in `scripts/media-curation.json`; source mapping is in `docs/media-inventory.md`.

Validate from `frontend`:
```powershell
npm run lint
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Production-time estimates in `frontend/lib/production.ts` remain hidden until the owner confirms them. See `docs/portfolio-review.md` for content provenance. Review changes locally before any push or deployment.
