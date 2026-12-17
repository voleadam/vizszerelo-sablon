export const company: { name: string; phone: string; towns: string[] } = {
  name: "VízPont",
  phone: process.env.NEXT_PUBLIC_PHONE?.trim() || "",
  towns: [],
}

export const links = [
  ["Szolgáltatások", "#szolgaltatasok"],
  ["Rólunk", "#rolunk"],
  ["Kiszállás", "#kiszallas"],
  ["Gyakori kérdések", "#gyik"],
  ["Kapcsolat", "#kapcsolat"],
]

export const services = [
  { title: "Vízszerelés", image: "viz", text: "Csaptelep és WC-tartály cseréje, szivárgás javítása a mosogató vagy a mosdó alatt." },
  { title: "Gázszerelés", image: "gaz", text: "Gázkészülék cseréjénél írja meg a jelenlegi készülék típusát és azt, hogy hová kerülne az új." },
  { title: "Fűtésszerelés", image: "futes", text: "Radiátorok és szelepek cseréje. Ha csak az egyik szoba marad hideg, ezt is jelezze." },
]

export const projects = ["Fürdőszoba-felújítás", "Konyha átalakítása", "Házépítés", "Vízbekötés"]
export const choices = [...services.map(s => s.title), ...projects, "Egyéb munka"]

export const questions = [
  ["Mit mondjak telefonon, ha szivárog a víz?", "A település után mondja el, hol látja a vizet, és hogy folyamatosan csöpög-e, vagy csak akkor, amikor megnyitja a csapot. Ha nem látja, honnan folyik, elég annyit mondania, hol lett nedves a fal vagy a padló."],
  ["Hogyan egyeztethetek a kiszállásról?", "Az ajánlatkérésben adja meg a települést és a kerületet, ha van. Írja le, mit kellene megjavítani, hogy a kiszállásról is egyeztetni tudjunk."],
  ["Mitől függ egy csapcsere ára?", "Az ár attól is függ, hogy falra vagy mosdóra szerelt csapot kell cserélni, és hogy az új csaptelepet már megvette-e. Jelezze azt is, ha a mosdó alatti elzárócsap szivárog, mert akkor azt is javítani kellhet."],
  ["Mit írjak az ajánlatkérésbe, ha nem fűt a radiátor?", "Írja meg, hány radiátor marad hideg, és mióta tapasztalja a hibát. Ha a kazán kijelzőjén hibakódot lát, a készülék típusával együtt azt is adja meg."],
  ["Mikor érdemes egyeztetni a fürdőszoba felújításáról?", "Még bontás előtt, amint tudja, hová kerül a mosdó és a zuhany. Ha például a kád helyére zuhanyt tervez, a lefolyó helyét is érdemes megnézni a burkolás előtt."],
  ["Kell pontos cím az ajánlatkéréshez?", "Elsőre elég a település és szükség esetén a kerület. Az utcát és a házszámot a kiszállás egyeztetésekor is megadhatja."],
]

export type Review = {
  author: string
  job: string
  text: string
  stars: 1 | 2 | 3 | 4 | 5
}

// Csak közzétételre jóváhagyott véleményekből számítunk átlagot.
export const reviews: Review[] = []

export const workExamples = [
  {
    title: "Zuhanyzó a kád helyén",
    image: "/kepek/furdo.webp",
    alt: "Üvegfalú zuhanyzó és falra szerelt mosdó",
    service: "Fürdőszoba-felújítás",
    description: "A lefolyó és a zuhanycsap helyének kialakítása burkolás előtt.",
  },
  {
    title: "Mosogató és csaptelep",
    image: "/kepek/konyha.webp",
    alt: "Magas ívű konyhai csaptelep a mosogatónál",
    service: "Konyha átalakítása",
    description: "A vízvezetékek és a lefolyó bekötése az új konyhapult alatt.",
  },
  {
    title: "Padlófűtés új házban",
    image: "/kepek/padlofutes.webp",
    alt: "Padlófűtés csövei betonozás előtt",
    service: "Házépítés",
    description: "A fűtéscsövek lefektetése a helyiségek alaprajza szerint.",
  },
]

export const references: (typeof workExamples[number] & {location: string})[] = []

export const prices: {title: string; amount: string; terms: string}[] = []
export const pricingFactors = [
  {
    title: "Kiszállás",
    terms: "A település mellett az is számít, hogy milyen időpontban kell kimenni. Jelezze, ha csak hétvégén tudja beengedni a szerelőt.",
  },
  {
    title: "Munkadíj",
    terms: "Egy szabadon futó csőhöz könnyebb hozzáférni, mint egy falban futóhoz. Ha bontani kell, a fal helyreállításáról is érdemes külön egyeztetni.",
  },
  {
    title: "Anyag és alkatrész",
    terms: "Ha már megvette az új csaptelepet vagy radiátort, írja meg a típusát. Így az ajánlatnál a bekötéshez szükséges további alkatrészekkel is számolhatunk.",
  },
]
