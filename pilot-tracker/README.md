# Better Grow — 60-Day Pilot Tracker

Mobile-first internal web app for tracking the Better Grow 60-day sales pilot
across 26 doors (hypermarkets, supermarkets, HoReCa) in the UAE.

**Stack:** Next.js (App Router) · SQLite via Prisma · Tailwind CSS.
Single deployable app, no external services.

## Features

- **Shared-password login** (`APP_PASSWORD` env var) — no per-user accounts.
- **Rep mode** — pick a rep in the header and everything (dashboard, doors)
  filters to their doors, with a big one-tap status advance button
  (Mark Pitched → Mark Accepted → Mark Delivered).
- **/dashboard** (landing page) — KPI cards: doors pitched, acceptance rate,
  delivered value, avg latest sell-through, total returns, conversion rate,
  weekly standing-order value; stacked status bars by rep and tier; activity feed.
- **/doors** — filter by rep / tier / status; tap a door for the detail sheet:
  status actions, dates & notes, weekly sell-through (retail only, weeks 1–8),
  and the day-14 (HoReCa) / day-60 (retail) outcome.
- **Guard rails** — status only moves forward via the advance button; backward
  moves require the explicit "Correct status" action (and are logged);
  sell-through is retail-only; "converted" unlocks only once a door is
  Delivered. Every write is timestamped into the activity feed.

## Run locally

```bash
cd pilot-tracker
npm install                       # also runs `prisma generate`
cp .env.example .env              # then set APP_PASSWORD
npm run db:setup                  # applies migrations + seeds the 26 doors
npm run dev                       # http://localhost:3000
```

Sign in with the value of `APP_PASSWORD` from your `.env`.

The seed is idempotent — it does nothing if doors already exist. To start
over: `rm prisma/dev.db && npm run db:setup`.

For production locally:

```bash
npm run build && npm start
```

## Environment variables

| Variable       | Purpose                                            |
| -------------- | -------------------------------------------------- |
| `DATABASE_URL` | SQLite file, e.g. `file:./dev.db` (relative to `prisma/`) or an absolute path like `file:/data/pilot.db` |
| `APP_PASSWORD` | The shared team password for login                 |

Changing `APP_PASSWORD` invalidates all existing sessions.

## Deploy

The only state is one SQLite file, so any box that can run Node (or a
container) with a persistent disk works.

### Docker (works anywhere — VPS, Fly, Railway)

A `Dockerfile` is included. It migrates + seeds on boot, so first start is
fully automatic.

```bash
docker build -t bg-pilot-tracker .
docker run -d -p 3000:3000 \
  -e APP_PASSWORD=your-team-password \
  -e DATABASE_URL=file:/data/pilot.db \
  -v bg-pilot-data:/data \
  --restart unless-stopped \
  bg-pilot-tracker
```

Put nginx/Caddy in front for TLS (e.g. `caddy reverse-proxy --from
pilot.example.com --to localhost:3000`).

### Fly.io (one command after setup)

```bash
fly launch --no-deploy            # detects the Dockerfile
fly volumes create data --size 1
fly secrets set APP_PASSWORD=your-team-password DATABASE_URL=file:/data/pilot.db
fly deploy
```

In `fly.toml`, mount the volume:

```toml
[mounts]
  source = "data"
  destination = "/data"
```

Keep it to a single machine (`fly scale count 1`) — SQLite is single-writer.

### Railway

1. New project → Deploy from GitHub repo (root directory: `pilot-tracker`).
   Railway builds the Dockerfile automatically.
2. Add a **Volume** mounted at `/data`.
3. Set variables: `APP_PASSWORD`, `DATABASE_URL=file:/data/pilot.db`.
4. Deploy — migrations and seed run on boot.

### Bare VPS (no Docker)

```bash
git clone <repo> && cd website-demo/pilot-tracker
npm ci
DATABASE_URL=file:/var/lib/bg-pilot/pilot.db APP_PASSWORD=... npm run db:setup
npm run build
DATABASE_URL=file:/var/lib/bg-pilot/pilot.db APP_PASSWORD=... npm start
```

Run it under systemd or `pm2 start npm -- start` to survive reboots, and back
up the pilot by copying one file: the SQLite database.

## Data model

- **Door** — tier, account, area, rep, status
  (Not Pitched → Pitched → Accepted → Delivered, or Declined),
  datePitched, dateDelivered, bundleValueAED, notes.
- **SellThroughEntry** — per retail door, weeks 1–8, cumulative %.
- **Outcome** — per door: returns AED, spec claims, converted (Yes/No),
  standing order AED/week, date converted, notes.
- **Activity** — append-only log of every write, shown on the dashboard.
