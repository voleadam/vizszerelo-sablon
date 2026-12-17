# Projektállapot · 2026. december 17.

**A főoldal minden sitemapben kért szakasza elkészült.** Az egyetlen elkészült oldal a [főoldal](http://127.0.0.1:3030/). [Asztali képernyőkép](docs/elonezet/desktop-full.jpg) · [Mobil képernyőkép](docs/elonezet/mobile-full.jpg)

Az aloldalak fejlesztése a főoldal jóváhagyására vár. A helyi Git-tárolóban nincs távoli cím. A GitHub CLI bejelentkezése ellenőrizve. Nem történt push vagy telepítés. A két, már a munkamappában lévő Markdown-forrás változatlan, nincs a saját commitokban.

## Indítás másik gépen

Node.js 24 és npm 11 alatt ellenőrizve. A forrásfájlok mellett a package-lock.json és a public/kepek könyvtár is szükséges. A fejlesztői és a tesztszerver ugyanazt a helyi címet használhatja.

```sh
npm ci
npx playwright install chromium --only-shell
npm run dev -- --hostname 127.0.0.1 --port 3030
```

Külön terminálban futtatható az `npm run check`, az `npm run build` és az `npm test`. A teszt szükség esetén elindítja a fejlesztői szervert. Az éles mód helyi ellenőrzésére build után az `npm start` használható.

## Mi működik

- A sürgős hibával érkező a nyitóblokkban találja a hívógombot. A tervezett munkához az „Ajánlatot kérek” gomb nyitja le a rövid űrlapot. A szolgáltatás és a település átkerül a részletes űrlapba.
- Rögzített navigáció, mobilmenü, három szolgáltatáskártya, egyeztetési szempontok, négy projektválasztó, kiszállási szakasz, kapcsolat, hat lenyitható kérdés, záró felhívás és lábléc. A kártyák jelenleg előválasztják a munkát. A települést a kiszállási szakaszban is meg lehet adni, mindhárom beviteli hely ugyanazt az értéket használja. A végleges szolgáltatásoldalak elkészültekor a részletezőkre is szükség lesz.
- A telefonszám hiányában a hívógomb tájékoztatást ad. Jóváhagyott szám a helyi `.env.local` fájlban a `NEXT_PUBLIC_PHONE` változóval állítható be, majd újraindítás vagy új build kell. Ez nyilvános adat lesz. Valós hívás nem történt.
- Az ajánlatkérő ellenőrzi a mezőket, és a látogató kérésére a vágólapra másolja a szöveget. A mezők tartalma csak az oldal memóriájában marad az újratöltésig. Nincs háttérben küldés, csatolmány, sikeres beküldést jelző üzenet vagy adatbázis. A keresőindexelés letiltva.

## Főoldali kiegészítések

A nyitóblokkban lévő értékelési hivatkozás az ügyfélvéleményekhez vezet. A szolgáltatások után jönnek a vélemények, majd az egyeztetés és a projektválasztó. A Munkáink után a kiszállási terület, az árak és a kapcsolat következik. A Rólunk a GYIK előtt kapott helyet. A lábléc közvetlenül elérhetővé teszi az új részeket is.

A jóváhagyott adatokat az app/content.ts fájlban lehet megadni.

- A reviews listából számoljuk az értékelési átlagot. Több véleménynél lapozó jelenik meg. Üres listánál a látogató helyben írhat és másolhat piszkozatot. A csillagokból ilyenkor nem készül nyilvános értékelés.
- A references lista helyére valódi munkák kerülhetnek fotóval és helyszínnel. Addig három, illusztrációként megjelölt munkapélda mutatja a kártyák elrendezését.
- A company.towns elemei választható településekként jelennek meg. A cím beírása önmagában nem igazol kiszállást.
- Az opcionális prices lista hiányában az árképzés tényezői láthatók. Közölhető díjnál az összeg mellé a pontos feltételek is szükségesek.
- A Rólunk tartalma mintaszöveg, illusztrációja szerszámtáska. Az aloldalak még nem készültek el.

## Döntések és források

Next.js 16 App Router, React 19, szigorú TypeScript, Tailwind CSS 4 és Lucide. A Turbopack CSS-feldolgozásánál a helyi portnyitás hibát adott, ezért az indítás és a build is Webpacket használ. Az oldal szerverkomponens, csak az interaktív elemek használnak kliensoldali állapotot. Egyszerű CSS-átmenetek, csökkentett mozgás támogatása. Összetett animációhoz még nincs tartalom.

A VízPont ideiglenes mintanév. Helyben betöltött Manrope, tengerészkék és élénk kék, világos kártyák, saját [illusztrációk és képpromptok](docs/kepek.md). A furgonon is szerepel a mintanév. A kilenc kép illusztráció, csapat- és referenciaképként nem használható.

A sorrend a viz-gaz-sitemap.rtf alapján készült. A [PlumbFix](https://plumb-fix.framer.website/) főoldalát, bemutatkozását, kapcsolati és hat szolgáltatásoldalát mindkét nézetben ellenőriztem. A négy csatolt kép az elrendezéshez szolgált támpontként. A magyar szöveget a kutatási brief, a [CopywritingCrew útmutató](https://copywritingcrew.com/website-copywriting-secrets-to-boost-your-traffic-and-sales-in-2022/) és az ai-szag-mentesitesi-brief.rtf alapján szerkesztettem át. A forrásmappa neve vizsszerelo-sablon az ongoing-sites könyvtárban.

## Hiányzó adatok és bekötések

| Terület | Ami még szükséges |
| --- | --- |
| Arculat és cég | Végleges név, logó, céges és nyilvános kapcsolati adatok, a feliratos kép cseréje vagy jóváhagyása. |
| Telefon és kiszállás | Telefonszám, e-mail, fogadási idő, települések és kerületek, ügyelet és sürgős esetek feltételei. A településlista helye az app/content.ts fájlban a company.towns tömb. |
| Munkák | A szolgáltatások, a négy projekttípus, a munkafolyamat és a GYIK szakmai jóváhagyása. Különösen a gázszerelés pontos köre, jogosultságai, vállalt készüléktípusok. |
| Díjak és feltételek | Közölhető árak, áfa, anyagköltség, kiszállás, minimumdíj, felárak, garancia, igazolt vállalási idők. Jelenleg nincs konkrét ár vagy ígéret. |
| Bemutatkozás | Valós cégtörténet, szakemberek, használható fotók, munkareferenciák, előtte–utána képpárok, hiteles vélemények és publikálási engedélyek. A vállalkozás tényleges adatai a megjelölt illusztrációk és a bemutatkozó mintaszöveg helyére kerülnek. |
| Űrlap | Jóváhagyott adatkezelési tájékoztató és hivatkozásai, fogadó rendszer, címzett, szerveroldali ellenőrzés, levélszemét elleni védelem, tényleges kézbesítési próba. Fotó csak csatolmányt kezelő bekötéssel. |
| Közzététel | Távoli GitHub-tároló kiválasztása, domain és tárhely, végleges tartalom jóváhagyása. A push és a telepítés külön engedélyhez kötött. |

## Ellenőrzés

Az `npm run check` és az `npm run build` sikeres. A Playwright Chromium 18 tesztje sikeres 1440 × 960 és 390 × 844 méreten. A teszt 12 szélességen vizsgálta a vízszintes túlfutást 320 és 1920 px között. A teljes képernyőképek mellett a nyitott rövid űrlapot is átnéztem. Az ellenőrzések lefedik a képek betöltését, a navigációt, a mobilmenüt, a GYIK billentyűzetes használatát, a hívás előnézetét, az előtöltést és a magyar mezőhibákat. A szakaszok sorrendjét, a munkapéldák és a település közös előtöltését, valamint a csillagok kattintásos és billentyűzetes kiválasztását is teszteltem. A jóváhagyott cégadatokat igénylő nézetek még nincsenek valós adatokkal ellenőrizve. A másolás sikerét és tiltását szimulált vágólappal teszteltem. Fizikai mobilon és éles címzettel még nincs ellenőrizve.

**Következő lépés** a főoldal megjelenésének és szövegének átnézése. Jóváhagyás után következhetnek a vállalt szolgáltatások részletezői és a többi aloldal.
