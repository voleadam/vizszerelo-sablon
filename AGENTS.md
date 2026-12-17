# Fejlesztés

- Kezdéskor olvasd el a PROJECT_STATUS.md-t, ellenőrizd a Git-állapotot, őrizd meg a meglévő módosításokat. A mérföldkövek végén frissítsd a státuszt.
- Next.js App Router, szigorú TypeScript, Tailwind CSS. Alapértelmezés a Server Component. Csak az interaktív részeket küldd a kliensre. Egyszerű átmenethez CSS-t használj, kezeld a csökkentett mozgást.
- A megosztott komponenseket és adatokat egy helyen tartsd. Külső bekötéshez a titkok szerveroldali környezeti változóba kerüljenek. Személyes adat ne kerüljön naplóba vagy URL-be.
- Beküldési sikert csak a fogadó rendszer visszaigazolása után mutass. Ellenőrizd a magyar hibaüzeneteket, a billentyűzetes használatot, a mobilos és asztali nézetet.
- Használd az npm zárolófájlt. Átadás előtt futtasd az npm run check, npm run build és npm test parancsokat.
- A saját változtatásokat külön, érthető angol üzenetű commitokba rendezd. A felhasználó kérésére minden módosítással járó feladat végén, sikeres ellenőrzés után töltsd fel a feladathoz tartozó commitokat az origin/main ágra normál push művelettel, majd ellenőrizd a távoli commit azonosítóját. Merge, force push, más destruktív Git-művelet vagy éles telepítés előtt kérj külön jóváhagyást.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
