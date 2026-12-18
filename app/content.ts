import { projects } from "./project-options"

// A sablonban minden itt szereplő üzleti adat cserélendő.
export const company = {
  name: "VízPont",
  legalName: "[Vállalkozás hivatalos neve]",
  phone: "+36 30 123 4567",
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
  { slug: "vizszereles", title: "Vízszerelés" },
  { slug: "gazszereles", title: "Gázszerelés" },
  { slug: "futesszereles", title: "Fűtésszerelés" },
] as const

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
  author: string
  job: string
  text: string
  stars: 1 | 2 | 3 | 4 | 5
}

// Fiktív szövegek a véleménysáv bemutatásához. Az oldalon mindenhol mintaként jelölendők.
export const reviews: Review[] = [
  {service: "Vízszerelés", author: "Varga Anna", job: "Csaptelepcsere", stars: 5, text: "A mosogató alatt minden reggel állt egy kis víz. A csere után együtt engedtük tele a medencét, hogy lássuk, száraz marad-e a szekrény."},
  {service: "Fűtésszerelés", author: "Kiss Tamás", job: "Radiátorcsere", stars: 4, text: "Az ablak alá alacsonyabb radiátort szerettünk volna. Még a rendelés előtt kiderült, hogy az újhoz a csövet is arrébb kell vinni."},
  {service: "Gázszerelés", author: "Szabó Júlia", job: "Gázkészülék cseréje", stars: 5, text: "Már az első telefon előtt felírtam a régi készülék típusát. A helyszínen átbeszéltük, mi fér el a konyhaszekrény mellett."},
  {service: "Vízszerelés", author: "Sipos Gábor", job: "WC-tartály", stars: 5, text: "Egész éjjel csorgott a víz a tartályból. Elég volt egy szelepet kicserélni, és végre csend van a lakásban."},
  {service: "Fűtésszerelés", author: "Farkas Katalin", job: "Fűtésjavítás", stars: 5, text: "A gyerekszobában mindig két fokkal hidegebb volt, mint a nappaliban. A beállítás óta mindkét szobában egyformán meleg van."},
  {service: "Vízszerelés", author: "Tóth Péter", job: "Lefolyócsere", stars: 5, text: "A régi szifontól alig fért el valami a mosdó alatt. Az újat hátrébb tették, így már a felső fiókot is be tudjuk tolni."},
  {service: "Gázszerelés", author: "Simon Réka", job: "Tűzhelycsere", stars: 5, text: "A költözés napjára beszéltük meg a tűzhely bekötését. Érkezés előtt telefonáltak, estére már az új konyhában főztünk."},
  {service: "Vízszerelés", author: "Bíró András", job: "Fürdőfelújítás", stars: 5, text: "Kádról zuhanyzóra váltottunk. Még burkolás előtt megmutatták, hová kerül a csap, így egy kicsit feljebb kérhettük."},
]

export const workExamples = [
  {
    title: "Üvegfalú zuhanyzó",
    image: "/kepek/furdo.webp",
    alt: "Üvegfalú zuhanyzó, törölközőszárító és mosdópult",
    service: "Fürdőszoba-felújítás",
    description: "A lefolyó és a zuhanycsap helyének kialakítása burkolás előtt.",
  },
  {
    title: "Konyhai vízvezeték szerelése",
    image: "/kepek/konyhai-szereles.webp",
    alt: "Kesztyűs kéz szerszámmal dolgozik egy csőcsatlakozáson",
    service: "Konyha átalakítása",
    description: "A vízvezetékek és a lefolyó bekötése az új konyhapult alatt.",
  },
  {
    title: "Padlófűtés új házban",
    image: "/kepek/padlofutes-csovek.webp",
    alt: "Padlófűtés csövei bütykös fektetőlemezen",
    service: "Házépítés",
    description: "A fűtéscsövek lefektetése a helyiségek alaprajza szerint.",
  },
  {
    title: "Radiátorszelep cseréje", image: "/kepek/futes.webp", service: "Fűtésszerelés",
    alt: "Kéz állítja a fehér lapradiátor termosztátfejét",
    description: "Új szelep és termosztátfej a nappali radiátorán.",
  },
  {
    title: "Gázmérők és csőhálózat", image: "/kepek/gazmerok.webp", service: "Gázszerelés",
    alt: "Kültéri gázmérők és a hozzájuk csatlakozó vezetékek",
    description: "Gázmérők és a hozzájuk tartozó csőhálózat.",
  },
  {
    title: "Vízvezeték csatlakozásának szerelése", image: "/kepek/csoillesztes.webp", service: "Vízszerelés",
    alt: "Szerelő kézzel illeszti össze a fém vezeték csatlakozóit",
    description: "A vezeték illesztéseinek szerelése és ellenőrzése.",
  },
  {image: "/kepek/galeria/17246030.webp", alt: "Üvegfalú zuhanyzó és kád egy tágas fürdőszobában", service: "Fürdőszoba-felújítás"},
  {image: "/kepek/galeria/1080721.webp", alt: "Világos konyha teljes nézete szigettel és fehér szekrényekkel", service: "Konyha átalakítása"},
  {image: "/kepek/galeria/36344878.webp", alt: "Fehér lapradiátor texturált téglafal előtt", service: "Fűtésszerelés"},
  {image: "/kepek/galeria/29455222.webp", alt: "Mintás burkolatú fürdőszoba mosdóval és zuhanyzóval", service: "Fürdőszoba-felújítás"},
  {image: "/kepek/galeria/29226620.webp", alt: "Szerelő kesztyűben csatlakozót illeszt egy radiátorhoz", service: "Fűtésszerelés"},
  {image: "/kepek/galeria/19943378.webp", alt: "Fürdőkád és üvegfalú zuhany egy modern fürdőszobában", service: "Fürdőszoba-felújítás"},
  {image: "/kepek/galeria/8146199.webp", alt: "Kompakt mosókonyha pult alá épített mosógéppel", service: "Vízszerelés"},
  {image: "/kepek/galeria/11701114.webp", alt: "Márványburkolatú fürdőszoba dupla mosdóval és üvegzuhannyal", service: "Fürdőszoba-felújítás"},
  {image: "/kepek/galeria/19227341.webp", alt: "Csempézett zuhanyzó üvegtégla ablakkal", service: "Fürdőszoba-felújítás"},
  {image: "/kepek/galeria/7028071.webp", alt: "Fehér fürdőkád és sötét mosdószekrény", service: "Fürdőszoba-felújítás"},
  {image: "/kepek/galeria/12880833.webp", alt: "Két munkás vízvezetéket javít egy kültéri árokban", service: "Vízszerelés"},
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
