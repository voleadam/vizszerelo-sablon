# Szolgáltatásoldalak, címkék és ikonok

A képek a teljes szakaszt mutatják. A rögzítés kezdetét és végét a [görgetési tesztek](../../../tests/sticky.spec.ts) ellenőrzik.

| Szakasz | Asztal | Mobil |
| --- | --- | --- |
| Vízszerelés | [1340 px](viz-1340.png) | [390 px](viz-390.png) |
| Gázszerelés | [1340 px](gaz-1340.png) | [390 px](gaz-390.png) |
| Fűtésszerelés | [1340 px](futes-1340.png) | [390 px](futes-390.png) |
| Szolgáltatáskártyák | [1340 px](ikonok-1340.png) | [390 px](ikonok-390.png) |
| Gyakori kérdések | [1340 px](gyik-1340.png) | [390 px](gyik-390.png) |
| Történetünk | [1340 px](tortenet-1340.png) | [390 px](tortenet-390.png) |
| Szerelési díjak | [1340 px](arak-1340.png) | [390 px](arak-390.png) |

## Használat az új blokkokban

```tsx
import { MapPin } from "lucide-react"
import { Tag } from "@/components/ui"
import { ServiceIcon } from "@/components/service-icon"

export function Example() {
  return <section>
    <Tag icon={MapPin}>Kiszállási terület</Tag>
    <h2>Hová kér szerelőt?</h2>
    <ServiceIcon name="vizszereles" size={44} />
    <span>Vízszerelés</span>
  </section>
}
```

A [Tag](../../../components/ui.tsx) szakaszcím elé való. Az icon prop egy Lucide-komponenst vár. A címke maga nem interaktív. A sötét háttérhez a szülő dark osztályát használja. A navigáció, az értékelési jelvény és a mezőfelirat maradjon a saját komponensében.

A [ServiceIcon](../../../components/service-icon.tsx) önálló, dekoratív SVG. A felirat adja az akadálymentes nevet. A méret alapértéke 44 px. A fehér kört a kártya symbol stílusa adja. A ServiceIconName értékei `vizszereles`, `gazszereles`, `futesszereles`, `furdoszoba`, `konyha` és `padlofutes`.

## Forrás és licenc

A [PlumberOne](https://plumberone.framer.ai/) nyilvános képei alapján az eredeti készlet és annak licence nem volt azonosítható. A hat új, saját rajzú szolgáltatásikonra az [MIT licenc](../../../public/licenses/service-icons.txt) vonatkozik. A szakaszcímkék a már telepített lucide-react készletet használják, a Lucide részei ISC, a Featherből származó ikonok MIT licencűek. A [csomag teljes jogi közleménye](../../../public/licenses/lucide.txt) az oldallal együtt elérhető.

## Összeillesztés

A [HandyMandy részletező](https://handymandy.framer.website/services/general-home-repairs) alapján a nyitóblokk után a #leiras következik. A #sos ezen belül külön egység, az űrlap mellett, a szöveges oszlopban. A gázoldalon az MVM-link és a vészhelyzeti tájékoztatás áll az első helyen. A rövid ServiceForm a meglévő QuoteProvider adatait használja. A települést, az opcionális elérhetőséget és a leírást a #ajanlat űrlap veszi át. A másik ág új űrlapjának bekötésekor ezeket az adatokat és az SOS külön kezelését meg kell őrizni.

A fejléc és a rögzítés a --header-height és a --header-offset változókat használja. 760 px-ig minden oszlop normál dokumentumfolyamban marad. A főoldali hero, a kiszállási blokk és a galéria új változatát a másik ág adja. A meglévő kiszállási címkénél a helyjelölő csak egyszer jelenik meg.
