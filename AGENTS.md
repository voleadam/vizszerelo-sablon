# Fejlesztés

- Kezdéskor olvasd el a PROJECT_STATUS.md-t, ellenőrizd a Git-állapotot, őrizd meg a meglévő módosításokat. A mérföldkövek végén frissítsd a státuszt.
- Next.js App Router, szigorú TypeScript, Tailwind CSS. Alapértelmezés a Server Component. Csak az interaktív részeket küldd a kliensre. Egyszerű átmenethez CSS-t használj, kezeld a csökkentett mozgást.
- A megosztott komponenseket és adatokat egy helyen tartsd. Külső bekötéshez a titkok szerveroldali környezeti változóba kerüljenek. Személyes adat ne kerüljön naplóba vagy URL-be.
- Beküldési sikert csak a fogadó rendszer visszaigazolása után mutass. Ellenőrizd a magyar hibaüzeneteket, a billentyűzetes használatot, a mobilos és asztali nézetet.
- Használd az npm zárolófájlt. Átadás előtt futtasd az npm run check, npm run build és npm test parancsokat.
- A saját változtatásokat külön, érthető angol üzenetű commitokba rendezd. Push, merge, destruktív Git-művelet vagy éles telepítés előtt kérj külön jóváhagyást.
