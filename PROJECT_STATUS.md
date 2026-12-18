# Projektállapot · 2026. december 18.

Elkészült a 10 oldalas, magyar nyelvű sablon. A sitemap feltételes részei is láthatók. A hiányzó adatokat a kérésnek megfelelően cserélhető minták helyettesítik. Az előnézet helyben fut, a keresőindexelés letiltva. Éles adatfogadás és közzététel nem történt.

## Logó

A navigáció és a lábléc a frissített logóképet használja. A navigációban a logó magassága legfeljebb 33 px.

## Szolgáltatások ikonjai

A hat szolgáltatáskártya az oldal többi ikonjához illeszkedő Lucide-vonalikonokat használ.

## Szerelési díjak

Az Árak, a Szolgáltatások és az egyes szerelési szolgáltatások oldalain a Szerelési díjak feletti „Árak · minta” címke nem jelenik meg.

## Záró felhívás

A közös záró felhívás visszakapta a korábbi képes hátterét és lekerekített kártyáját. A főoldalon és minden olyan belső oldalon, ahol szerepel, azonos térközt és reszponzív megjelenést használ.

## Kiszállási terület elrendezése

A kiszállás egyeztetésére vezető gomb középen, mindkét oszlop alatt található. Asztalon a kép alsó éle a településkártyák aljához igazodik; mobilon a tartalom egymás alatt marad.

## Kiszállási terület képe

A furgont ábrázoló kép a többi képhez hasonlóan a közös, reszponzív saroklekerekítést használja.

## Fejléc logómérete

A fejléc teljes logója a navigációs telefonhívó gomb 44 px-es magasságához igazodik; a lábléc logója változatlan.

## Képgaléria

A Munkáink oldalon 17 kép látható, ebből 11 új Pexels-fotó helyben tárolt WebP formátumban. A galéria mind a 17 fotót munkatípusok szemléltetésére használja. A [forráslista](docs/galeria-kepek.md) fotónként rögzíti a forrást és a szerzőt, valamint ismerteti a Pexels licencet és a kreditálást.

Asztalon az első kilenc kép három oszlopban, mobilon két oszlopban jelenik meg. A további nyolc kép egy kattintással megnyitható, a rács kilenc képre zárható vissza. A többi oldal legfeljebb három képet mutat. A képre kattintva vagy a nagyítógombot billentyűvel aktiválva teljes képernyős nézet nyílik. Nyilakkal lehet léptetni, Escape-pel vagy az X gombbal bezárni. A képek alatt nincs külön ajánlatkérő gomb. A nagyított nézet fekete, 90%-os hátteret, kék vezérlőket és lekerekített képet kapott; a billentyűs használat változatlan.

Az npm run check, az npm run build és a kész buildre futtatott npm test -- --workers=2 sikerült. Mind a 90 Playwright-teszt átment. Külön ellenőriztük a képadagokat, a nagyítást és a galériagombok eltávolítását mind a kilenc érintett oldalon, továbbá a nyitóblokkot, a rövid űrlap adatátadását és az öt lépéses ajánlatkérést. Az indexelés tiltott, a valódi levélküldés nincs bekapcsolva.

[Asztali rács](docs/elonezet/galeria/racs-1440.jpg) · [Mobil rács](docs/elonezet/galeria/racs-390.jpg) · [Asztali nagyítás](docs/elonezet/galeria/nagyitas-1440.jpg) · [Mobil nagyítás](docs/elonezet/galeria/nagyitas-390.jpg)

## Jóváhagyott ágak integrációja · 2026. december 18.

Új ág az origin/main ce438a761aedb96943abcab13ea38ac8f8d87e99 állapotából, codex/integrate-approved-no-gallery néven. Beolvasztva az öt kért ág, home-lead-coverage (27a906b), service-sticky-visuals (429efcd), small-header-hero (47d5f46), small-reviews-images (08161d6) és small-quote-submit (2490ff1).

Az új nyitóblokkon a frissebb 24/7 címke, telefonszám és jobbra nyíl szerepel. A véleményoldal és a rá mutató linkek megszűntek. A régi kapcsolatfelvételi űrlap küldés nélküli előnézetet ad. Az öt lépéses projektűrlap megtartotta a POST végpontot, a szerveroldali ellenőrzést és a fogadó szolgáltatás visszaigazolásához kötött sikert. A levélküldés bekapcsolásához továbbra is szükséges a dokumentált szerverkonfiguráció.

A works-gallery ágból sem commitot, sem fájlt nem vettünk át. A Munkáink oldal fájlja, a galériaképek és az adatok változatlanok. A közös WorkGallery a megosztott Tag ikon kivételével az eredeti. Megmaradt a képrács, az Illusztráció jelölés és a kattintásos előtöltés. A külön integrációs teszt kilenc oldalon minden munkakártyát végigkattint mindkét nézetben. A galéria munkamappáját nem módosítottuk.

Az npm run check és npm run build sikerült. A kész builden 86/86 Playwright-teszt sikerült mobilon és asztalon, beleértve a beküldési hibákat, az újrapróbálást, az egyszeri fogadást és a galéria előtöltését. Valódi e-mailt nem küldtünk. A mobilos és asztali látványt külön is ellenőriztük, a képek a docs/elonezet/integracio mappában vannak. Az első tesztkörben feltárt árlista-elrendezési átfedést javítottuk.

A GitHubon nincs konfigurált Actions-workflow, repository webhook, Pages-oldal, deployment vagy deployment environment, a main commiton nincs külső deploy check. Az indexelési tiltás változatlan.

## Szolgáltatásoldalak és címkék · fix/service-sticky-visuals

A kiinduló commit a közös `ce438a761aedb96943abcab13ea38ac8f8d87e99`. A részletezőkön a hero után balra a szolgáltatás leírása és az SOS tájékoztatás, jobbra a rövid űrlap látható. A gázoldalon a vészhelyzeti tájékoztatás és az MVM-link megelőzi a szerelési leírást. Az űrlap, valamint a GYIK, a Történetünk és az Árak oldal díjlistája melletti bevezető 761 px-től a fejléc alatt marad a saját oszloppárjának végéig. Mobilon a tartalom egymás alatt olvasható.

A [14 előnézet és az összeillesztési útmutató](docs/elonezet/sticky/README.md) bemutatja a Tag és a ServiceIcon használatát, a licenceket és az űrlap adatátadását. Az új képek az érintett szakaszoknál felülírják a korábbi teljes oldalas előnézetek látványát.

## Oldalak és szakaszok

| Oldal | Tartalom |
| --- | --- |
| [Főoldal](http://127.0.0.1:3030/) | Nyitóblokk hívással, rövid űrlappal és értékelési összesítéssel, előnyök, szolgáltatások, vélemények, munkafolyamat, ötlépéses ajánlatkérő, munkák, települések, árak, kapcsolat, bemutatkozás, hat GYIK és záró felhívás. |
| [Szolgáltatások](http://127.0.0.1:3030/szolgaltatasok) | Hat átfordítható kártya, előnyök, díjak, vélemények, ajánlatkérő, munkák és záró felhívás. |
| [Vízszerelés](http://127.0.0.1:3030/szolgaltatasok/vizszereles) · [Gázszerelés](http://127.0.0.1:3030/szolgaltatasok/gazszereles) · [Fűtésszerelés](http://127.0.0.1:3030/szolgaltatasok/futesszereles) | Saját nyitókép és szöveg, SOS, rövid űrlap, hiba és megoldás, előnyök, saját díjtételek, oldalanként öt külön kérdés és válasz, vélemények, előtöltött kapcsolatfelvétel, kapcsolódó munkák, záró felhívás. |
| [Rólunk](http://127.0.0.1:3030/rolunk) | Nyitóblokk, háromrészes cégtörténet, szakemberek, jogosultság helye, előnyök, vélemények, kapcsolat, munkák, záró felhívás. |
| [Munkáink](http://127.0.0.1:3030/munkaink) | Nyitóblokk, 17 képes galéria, előnyök, ügyfélvélemények, kapcsolat. |
| [Árak](http://127.0.0.1:3030/arak) | Nyitóblokk értékeléssel, hat díjtétel és költségtényezők, galériaelőnézet, vélemények, kapcsolat. |
| [Kapcsolat](http://127.0.0.1:3030/kapcsolat) | Nyitóblokk értékeléssel, elérhetőségek, települések, ajánlatkérés, ügyfélvélemények, munkák, záró felhívás. |
| [Adatkezelési tájékoztató](http://127.0.0.1:3030/adatkezeles) | Hét témakört tartalmazó tervezet a láblécből és az ajánlatkérőből elérhetően. A végleges szöveg jóváhagyásra vár. |

Közös rögzített fejléc, mobilmenü és lábléc minden oldalon. A Munkáink és az Árak menüpont a mintatartalommal is elérhető. A települések a főoldalon maradtak. A gázszivárgási hivatkozás az [MVM hibabejelentő listájára](https://www.mvmnext.hu/foldgaz/Egyetemes-Szolgaltatas/Ugyintezes/ugyfelkapcsolat/gazszivargas-bejelentes) mutat. A mellette lévő űrlap csak tervezett gázszereléshez használható.

## Főoldali ajánlatkérés és kiszállás

A `fix/home-lead-coverage` ág alapja a `ce438a761aedb96943abcab13ea38ac8f8d87e99` commit. [Asztali és mobilképek](docs/elonezet/README.md) · [Külön helyi előnézet](http://127.0.0.1:3146/)

- A [HeyPlumber](https://heyplumber.framer.website/) mintáját követő nyitókép alatt a gyors hibabejelentő külön végpontra küld. A hívás gomb közvetlen telefonlinket használ.
- A [tervezett munka](http://127.0.0.1:3146/#tervezes) külön öt lépésben adható meg. A négy projekthez tartozó kérdések az [app/project-options.ts](app/project-options.ts) fájlban módosíthatók. A visszalépés megtartja a válaszokat, a projekt és a terjedelem cseréje törli a korábbi ág részleteit és megjegyzését. Az összegzés soronként szerkeszthető.
- A [VEXNOR](https://vexnor.framer.website/) mintája szerinti kiszállási kártyák a `company.towns` öt mintatelepülését használják. A további település kézzel írható be, a lefedettséget és a díjat a vállalkozásnak kell megerősítenie.

### Az ajánlatkérő levélküldése

A [POST végpont](app/api/ajanlat/route.ts) a szerveren is [ellenőrzi a válaszokat](app/project-request.ts). A [levélküldő](app/api/ajanlat/mail.ts) csak a [Resend API](https://resend.com/docs/api-reference/emails/send-email) sikeres válasza és levélazonosítója után jelez elfogadást. A látogató címe a Reply-To mezőbe kerül. Az azonos tartalmú kéréseket a gomb tiltása és egy szerveroldali HMAC-ből képzett [idempotenciakulcs](https://resend.com/docs/dashboard/emails/idempotency-keys) védi a Resend 24 órás időablakában. A szerver nem naplózza az űrlapadatokat. A visszautasított kérés válaszai a megnyitott oldalon maradnak.

A levélküldés alapból ki van kapcsolva. A hiányzó konfiguráció esetén a végpont 503-at ad. A teszt a külső szolgáltatót helyettesíti, valódi levelet nem küld. Az élesítéshez a [.env.example](.env.example) alapján a szerveren kell beállítani az alábbi értékeket.

| Változó | Feladat |
| --- | --- |
| `RESEND_API_KEY` | Küldésre jogosult szerveroldali API-kulcs |
| `QUOTE_FROM` | A szolgáltatónál hitelesített saját domainen lévő feladói e-mail-cím |
| `QUOTE_TO` | A vállalkozás tényleges fogadó e-mail-címe |
| `QUOTE_MAIL_MODE` | Az `off` csak előnézetre szolgál. A `live` engedélyezi a valódi továbbítást. |

Élesítés előtt szükséges a domain hitelesítése, a kézbesítés és a válaszcím ellenőrzése a tényleges postaládában, a tárhely naplózásának és a visszaélések elleni korlátoknak a beállítása, továbbá az adatkezelési tervezet jóváhagyása. A szolgáltatói elfogadás után a kézbesítés még meghiúsulhat.

## Főoldali előnysáv

A [nyitókép alatti sávban](http://127.0.0.1:3030/#elonyok) a [PlumbFix](https://plumb-fix.framer.website/) mintáját követve balra rövid leírás áll, jobbra hat ikonos előny fut. Mobilon a leírás felülre kerül. A sor leállítógomb nélkül fut. Csökkentett mozgásnál az összes elem egyszerre olvasható. A belső oldalak megtartották a három hivatkozást.

A [magyar mintaszövegek](components/benefits-ticker.tsx) a vállalt szolgáltatások szerint pontosítandók. [Asztali kép](docs/elonezet/elonyok-1328.png) · [Mobilkép](docs/elonezet/elonyok-390.png) · [Playwright-ellenőrzés](tests/benefits.spec.ts)

## Szolgáltatáskártyák

A [főoldalon](http://127.0.0.1:3030/#szolgaltatasok) és a Szolgáltatások oldalon a [Handy minta](https://handymandy.framer.website/) alapján hat közös kártya jelenik meg. A víz-, gáz- és fűtésszerelés saját oldalra vezet. A fürdőszoba-felújítás, a konyhai vízszerelés és a padlófűtés linkje közvetlenül a kapcsolódó leírást nyitja meg a meglévő részletezőkön.

Az ikon, a cím és a rövid bevezető helyén rámutatásra, koppintásra, Enterre vagy szóközre megjelenik a munkák listája és a „Részletek” link. A bezáráshoz az X vagy az Escape használható. Csökkentett mozgás mellett a váltás azonnali. A [kártyák mintaszövegeit](components/service-cards.tsx) a ténylegesen vállalt munkákhoz kell igazítani.

[Asztali kép](docs/elonezet/szolgaltataskartyak-1340.png) · [Mobilkép](docs/elonezet/szolgaltataskartyak-390.png) · [Playwright-ellenőrzés](tests/service-cards.spec.ts)

## Sötétkék kártyák

Az egyeztetési, SOS- és kapcsolati blokkok, valamint a szolgáltatáskártyák hátoldalai közös SVG-hátteret használnak. A bal alsó és a jobb felső pontminta mérete a kártyához igazodik. [Asztali kép](docs/elonezet/pontminta-1270.png) · [Mobilkép](docs/elonezet/pontminta-390.png)

## Ügyfélvélemények

A „Rólunk mondták” szakaszból kikerült a leállítógomb. A szakasz ajánlatkérőre mutató felhívást tartalmaz.

A [CorePlumb mintája](https://plumbers-template.framer.website/) alapján kilenc oldalon két ellentétes irányú, folyamatos véleménysáv fut. Az egérmutató alatti sor megáll. A hivatkozásra lépve mindkét sor megáll. Csökkentett mozgás mellett a sorok kézzel görgethetők. A külön véleményoldal megszűnt.

A nyolc mintavéleményt monogram jelöli. Nyolcnál kevesebb bejegyzésnél a közös szakasz is álló rácsra vált. [Asztali kép](docs/elonezet/velemenysav-1270.png) · [Mobilkép](docs/elonezet/velemenysav-390.png)

A Kapcsolat oldali értékelés statikus, az illusztrációs képek címkéi lekerültek. A képek továbbra is minták, az eredeti képfájlok változatlanok.

## Tartalomcsere és élesítés

- **[app/content.ts](app/content.ts)** – cégnév, hivatalos név, cím, e-mail, fogadási idő, települések, várható kiszállás, garancia, jogosultságok. A közös `company.phone` mező értéke +36 30 123 4567; a fejléc és a többi saját híváslink is ezt használja.
- **Szolgáltatások** – az előnézet a három fő kategóriát használja. A vállalt munkák, képesítések, SOS elérhetőség, folyamatok és válaszok szakmai ellenőrzése szükséges. A részleteket az [app/service-details.ts](app/service-details.ts) tartalmazza. A történet és a munkatársak a [Rólunk oldalon](app/rolunk/page.tsx) cserélhetők.
- **Árak** – az app/content.ts prices és pricingFactors listái, valamint a [közös árblokk](components/home-sections.tsx) kiszállási, minimumdíj- és felármezői várnak tényleges összegekre és az adózás, a munkadíj, az anyagköltség és a garancia pontos feltételeire.
- **Vélemények és fotók** – az app/content.ts reviews és workExamples tömbjei fiktív minták. Az átlag a mintákból számolódik. Csak engedélyezett ügyfélidézetekkel, valós munkákkal és saját fotókkal élesíthető. A 12 helyi [fotó forrása és licence](docs/kepek.md) és a [további 11 galériafotó](docs/galeria-kepek.md) dokumentálva van. A kötelező kreditek a láblécben találhatók. Jóváhagyás után az érintett mintajelöléseket és az előnézeti láblécszöveget is frissíteni kell.
- **Kapcsolat** – a szolgáltatásoldali rövid űrlap, a munkakártyák és a településválasztó a másolható piszkozatot töltik elő. Beállított levélküldésnél a főoldali gyors hibabejelentő és az ötlépéses űrlap küldhet e-mailt. Nincs csatolmányfeltöltés vagy véleményközzététel.

- **Kapcsolat** – a szolgáltatásoldali rövid űrlap átadja a helyszínt, a megadott elérhetőséget és a leírást a részletes űrlapnak. A főoldali projektválasztó, a munkakártyák és a településválasztó is előtölt. Jelenleg a böngészőben lehet másolni a piszkozatokat. Nincs feltöltés, üzenetküldés vagy véleményközzététel. Szükséges a fogadó rendszer, címzett, szerveroldali ellenőrzés, visszaélés elleni védelem és a kézbesítési próba. Fotómezőt a csatolmánykezelés bekötésekor kell felvenni.
- **Adatkezelés** – a [tervezet](app/adatkezeles/page.tsx) kitöltendő a végleges folyamatok, adatkezelő, szolgáltatók és kapcsolattartók szerint. A jogi szöveg és a tényleges adatkezelés jóváhagyása még hiányzik.
- **Közzététel** – domain, tárhely, végleges márka és tartalom, éles ellenőrzés, majd az indexelési tiltás feloldása. Az éles telepítéshez külön engedély szükséges. A két eredeti Markdown-forrás változatlanul a munkamappában maradt.
- **GitHub** – a helyi `main` ág a [voleadam/vizszerelo-sablon nyilvános tároló main ágát](https://github.com/voleadam/vizszerelo-sablon/tree/main) követi. Ennél a feladatnál csak a külön fejlesztői ág tölthető fel.

## Helyi fejlesztés és ellenőrzés

Node.js 24, npm 11, Next.js 16 App Router, React 19, szigorú TypeScript, Tailwind CSS 4, Lucide és helyi Manrope. A Turbopack portnyitási hibája miatt Webpack fut. A CSS-átmenetek figyelembe veszik a csökkentett mozgást. A böngészőoldali műveletet igénylő gombok az eseménykezelők betöltése után aktiválódnak.

```sh
npm ci
npx playwright install chromium --only-shell
npm run dev -- --hostname 127.0.0.1 --port 3030
```

Külön terminálban futtatható az `npm run check`, az `npm run build` és az `npm test -- --workers=2`. A Playwright szükség esetén elindítja a fejlesztői szervert. Friss képernyőképek minden útvonalról a test-results könyvtárban készülnek. A fizikai készüléken, valódi telefonszámmal és éles fogadó rendszerrel végzett ellenőrzés még hátravan.

Az ág elkülönített teszteléséhez a build után a `PLAYWRIGHT_BUILD=1 PLAYWRIGHT_PORT=3156 npm test -- --workers=2` parancs új helyi szervert indít kikapcsolt levélküldéssel. [Űrlappróbák](tests/project.spec.ts) · [Levélpróba](tests/mail.spec.ts)

Az ágon az `npm run check` és az `npm run build` sikerült. A végleges futásban mind a 70 Playwright-teszt átment. Az első futásban a vízbekötési teszt kétszer választotta ugyanazt a jelölőnégyzetet. A javított teszt két különböző lehetőséget jelöl be. A próbák lefedik mind a négy projektágat, a terjedelemváltást, a visszalépést, a szerkesztést, a magyar mezőhibákat, az előtöltést és a szimulált levélküldés állapotait. Az éles címre történő kézbesítést még ellenőrizni kell.

A saját ág TypeScript-ellenőrzése és buildje hibamentes volt. Az elkülönített helyi builden mind a 70 Playwright-teszt sikerült (`PLAYWRIGHT_PORT=3143 npm test -- --workers=2`). A [görgetési tesztek](tests/sticky.spec.ts) ellenőrzik a rögzítés határait és a mobilos sorrendet. Az előnysáv helyzetét görgetés közben egyetlen képkockán belül mérjük. Egy korábbi ellenőrzéskor a fejlesztői szerveren a munkagalériából indított előtöltés asztali és mobilméretben is üres maradt, az elkülönített builden mindkét méretben működött. A [képernyőképek jegyzéke](docs/elonezet/README.md) mind a 11 oldal asztali és mobilnézetét tartalmazza. A teszt ellenőrzi a szakaszok sorrendjét, a képek betöltését, a vízszintes túlfutást, a belső útvonalakat, a GYIK-et, a mobilmenüt, a véleménysávok irányát, megállítását és a csökkentett mozgást és az előtöltést. Lassabb betöltésnél a gombok idő előtti kattintása újratöltést okozott, ezt a ClientButton komponens javítja.

## Források

Az oldalsorrend alapja a viz-gaz-sitemap.rtf. A látványterv a [PlumbFix](https://plumb-fix.framer.website/) és a csatolt négy képernyőkép alapján készült. A magyar szövegekhez a kutatási brief, az ai-szag-mentesitesi-brief.rtf és a [CopywritingCrew útmutató](https://copywritingcrew.com/website-copywriting-secrets-to-boost-your-traffic-and-sales-in-2022/) szolgált támpontként.

## Fejléc és hero kis javításai · 2026. december 18.

A `fix/small-header-hero` ág a `ce438a761aedb96943abcab13ea38ac8f8d87e99` commitból indul. A fejléc arányos logója a CTA magasságához igazodik, jobb oldalon közvetlen telefonlink szerepel. A főoldali hero egyetlen nem kattintható 24/7 címkét kapott, az ajánlatkérő nyila jobbra mutat. A cél és az SOS-űrlap változatlan. A lábléc tetejére ugró és a `.skip` link kikerült. A hero-címke az új hero ággal ütközhet; erről a főchat értesítést kapott.

Ellenőrzés: `npm run check` és `npm run build` sikeres. A saját 3132-es porton futó külön production builden mind az 58 Playwright-teszt sikerült (asztal és mobil). A telefonlink célja `tel:+36301234567`, próbahívás nélkül ellenőrizve. A két eltávolított link nincs a DOM-ban; a rövid ajánlatkérő továbbra is nyitható.

## Munkáink galéria

A Munkáink oldalon a hero után közvetlenül a képgaléria következik; a külön galériacím és bevezető szöveg kikerült. Más oldalakon a galéria címe megmaradt.

A főoldali projektválasztóból eltávolítottuk a nyitóblokkhoz visszavezető „Sürgős javítást kérek” hivatkozást.

Az Árak és Kapcsolat oldalon az értékelési összesítő azonos megjelenésű, nem kattintható címke, nyíl ikon nélkül.

Az Árak és Kapcsolat oldali értékelési címkék visszakapták az eredeti lekerekítést.

A főoldali hero egyoszlopos szöveget és telefonszámos híváslinket kapott. A gyorsűrlap a név, telefonszám, helyszín és probléma megadásával külön szerveroldali útvonalon küld; csak a fogadó szolgáltatás igazolása után jelez sikert. A kézbesítéshez továbbra is szükséges az éles levelezési konfiguráció.

## Összevont helyi előnézet · 2026. december 18.

A főoldali és belső oldali hero címek és leírások maximális szélessége 630 px. A Szolgáltatások, Munkáink, Árak és Kapcsolat oldalak tetején további 50 px térköz jelenik meg. A módosítások az összevont helyi előnézet alapján készültek.

## Főoldali hívásgomb

A főoldali gyors hibabejelentő Küldés gombja mellett sötétkék „Hívj minket” gomb található; a korábbi külön hero hívásgomb helyére került.

## Technikai audit és gyors hibabejelentés

A gyorsűrlap mezői küldés közben és visszaigazolás után csak olvashatók. Sikertelen küldés után az adatok javíthatók és újraküldhetők. A tíz nyilvános oldal helyi ellenőrzése során mindegyik egyedi címet és leírást, valamint noindex, nofollow beállítást adott. A végleges domainhez tartozó canonical címek, robots.txt és sitemap.xml az élesítés előtt rendezendők.

## SEO a Netlify buildben

A Production környezetben a SEO_ORIGIN a jóváhagyott HTTPS-cím útvonal nélkül. Enélkül nincs canonical. Az indexelés engedélyezéséhez ezen felül SEO_INDEXING=true és a Netlify által adott CONTEXT=production szükséges. Módosítás után új build kell. Más esetben noindex marad, a sitemap üres, a robots.txt engedi a noindex kiolvasását. Az adatkezelési tervezet mindig noindex, a sitemapből kimarad.

## Képi finomítás

A főoldali nyitókép tág konyhafelújítási jelenetet mutat. A csapközelik helyére csőszerelés, felújítási részletek, illetve tágabb konyha- és mosókonyhaképek kerültek. A közös zárókártyához visszakerült az eredeti generált illusztráció külön fájlként, a kiszállási fotó változatlan. Az aktív [fotóforrásokat](docs/kepek.md) és [galériaképeket](docs/galeria-kepek.md) a két jegyzék tartalmazza.

A láblécben az adatkezelési tájékoztató az alsó sorba került; a Tudnivalók oszlop és a Projektválasztó hivatkozás kikerült.
