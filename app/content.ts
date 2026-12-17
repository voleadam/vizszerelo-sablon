// A sablonban minden itt szereplő üzleti adat cserélendő.
export const company = {
  name: "VízPont",
  legalName: "[Vállalkozás hivatalos neve]",
  phone: process.env.NEXT_PUBLIC_PHONE?.trim() || "+36 XX XXX XXXX",
  email: "info@vizpont.example",
  address: "[Irányítószám, település, utca és házszám]",
  hours: "Hétfő–péntek 8–17 óráig",
  towns: ["Budapest", "Budaörs", "Érd", "Törökbálint", "Diósd"],
  warranty: "[garancia időtartama és feltételei]",
  availability: "[várható kiszállási idő]",
  gasLicense: "[gázszerelő neve, jogosultsága és nyilvántartási száma]",
}

export const links = [
  ["Szolgáltatások", "/szolgaltatasok"],
  ["Rólunk", "/rolunk"],
  ["Munkáink", "/munkaink"],
  ["Árak", "/arak"],
  ["Kapcsolat", "/kapcsolat"],
]

export const services = [
  { slug: "vizszereles", title: "Vízszerelés", image: "viz", text: "Csaptelep és WC-tartály cseréje, szivárgás javítása a mosogató vagy a mosdó alatt." },
  { slug: "gazszereles", title: "Gázszerelés", image: "gaz", text: "Gázkészülék cseréjénél írja meg a jelenlegi készülék típusát és azt, hogy hová kerülne az új." },
  { slug: "futesszereles", title: "Fűtésszerelés", image: "futes", text: "Radiátorok és szelepek cseréje. Ha csak az egyik szoba marad hideg, ezt is jelezze." },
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
  service: string
  portrait: number
  author: string
  job: string
  text: string
  stars: 1 | 2 | 3 | 4 | 5
}

// Fiktív szövegek a véleménysáv bemutatásához. Az oldalon mindenhol mintaként jelölendők.
export const reviews: Review[] = [
  {service: "Vízszerelés", portrait: 0, author: "Varga Anna", job: "Csaptelepcsere", stars: 5, text: "A mosogató alatt minden reggel állt egy kis víz. A csere után együtt engedtük tele a medencét, hogy lássuk, száraz marad-e a szekrény."},
  {service: "Fűtésszerelés", portrait: 1, author: "Kiss Tamás", job: "Radiátorcsere", stars: 4, text: "Az ablak alá alacsonyabb radiátort szerettünk volna. Még a rendelés előtt kiderült, hogy az újhoz a csövet is arrébb kell vinni."},
  {service: "Gázszerelés", portrait: 2, author: "Szabó Júlia", job: "Gázkészülék cseréje", stars: 5, text: "Már az első telefon előtt felírtam a régi készülék típusát. A helyszínen átbeszéltük, mi fér el a konyhaszekrény mellett."},
  {service: "Vízszerelés", portrait: 3, author: "Sipos Gábor", job: "WC-tartály", stars: 5, text: "Egész éjjel csorgott a víz a tartályból. Elég volt egy szelepet kicserélni, és végre csend van a lakásban."},
  {service: "Fűtésszerelés", portrait: 4, author: "Farkas Katalin", job: "Fűtésjavítás", stars: 5, text: "A gyerekszobában mindig két fokkal hidegebb volt, mint a nappaliban. A beállítás óta mindkét szobában egyformán meleg van."},
  {service: "Vízszerelés", portrait: 5, author: "Tóth Péter", job: "Lefolyócsere", stars: 5, text: "A régi szifontól alig fért el valami a mosdó alatt. Az újat hátrébb tették, így már a felső fiókot is be tudjuk tolni."},
  {service: "Gázszerelés", portrait: 6, author: "Simon Réka", job: "Tűzhelycsere", stars: 5, text: "A költözés napjára beszéltük meg a tűzhely bekötését. Érkezés előtt telefonáltak, estére már az új konyhában főztünk."},
  {service: "Vízszerelés", portrait: 7, author: "Bíró András", job: "Fürdőfelújítás", stars: 5, text: "Kádról zuhanyzóra váltottunk. Még burkolás előtt megmutatták, hová kerül a csap, így egy kicsit feljebb kérhettük."},
]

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
  {
    title: "Radiátorszelep cseréje", image: "/kepek/futes.webp", service: "Fűtésszerelés",
    alt: "Termosztatikus szelep egy ablak alatti radiátoron",
    description: "Új szelep és termosztátfej a nappali radiátorán.",
  },
  {
    title: "Fali kazán bekötése", image: "/kepek/gaz.webp", service: "Gázszerelés",
    alt: "Fali kazán csatlakozásai",
    description: "A régi készülék helyén a vezetékek hozzáigazítása az új kazánhoz.",
  },
  {
    title: "Mosdószifon javítása", image: "/kepek/viz.webp", service: "Vízszerelés",
    alt: "Mosdó alatti szifon szerelése",
    description: "A szivárgó tömítés cseréje és a lefolyó ellenőrzése.",
  },
]

export const prices = [
  {service: "Vízszerelés", title: "Csaptelep cseréje", amount: "XX XXX Ft / db", terms: "A régi csap leszerelése és az új felszerelése. A csaptelep ára külön tétel."},
  {service: "Gázszerelés", title: "Készülékcsere felmérése", amount: "XX XXX Ft / alkalom", terms: "A készülék helyének és a meglévő csatlakozásoknak az ellenőrzése. A szerelés külön munka."},
  {service: "Fűtésszerelés", title: "Radiátor cseréje", amount: "XX XXX Ft / db", terms: "Csere a meglévő csatlakozási pontokon. A radiátor, a szelepek és a csőátalakítás külön tétel."},
  {service: "Vízszerelés", title: "Szifon cseréje", amount: "XX XXX Ft / db", terms: "A régi szifon bontása és az új bekötése. A szifon árát külön kell számolni."},
  {service: "Gázszerelés", title: "Gázvezeték áthelyezése", amount: "Felmérés alapján", terms: "A nyomvonal és az érintett csatlakozások alapján. A tervezés és az ügyintézés díja külön egyeztetendő."},
  {service: "Fűtésszerelés", title: "Radiátorszelep cseréje", amount: "XX XXX Ft / db", terms: "A szelep cseréjének munkadíja. Az alkatrész és a rendszer esetleges leürítése külön tétel."},
]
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
