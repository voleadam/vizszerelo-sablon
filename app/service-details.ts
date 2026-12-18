export type ServiceInfo = {
  photo: string
  lead: string
  urgent: string
  hint: string
  heading: string
  body: [heading: string, paragraph: string, id?: string][]
  faq: [string, string][]
  examples: string[]
}

export const details: Record<string, ServiceInfo> = {
  vizszereles: {
    photo: "falban-futo-csovek",
    lead: "Csöpög a csap, átázott a fal, vagy új helyre kerülne a mosogató? Javításhoz és a vízvezetékek átalakításához is kereshet minket.",
    urgent: "Folyik a víz a csőből?",
    hint: "Telefonon mondja meg, hol látja a vizet, és hogy folyamatosan folyik-e. Csőtörésnél ne várjon írásos válaszra.",
    heading: "Honnan kerül víz a mosogató alá?",
    body: [
      ["Szivárgás a szekrényben", "Ha csak a medence leengedésekor jelenik meg a víz, először a szifont és a lefolyó csatlakozásait nézzük meg. Ha éjjel is nedves lesz a szekrény, a bekötőcsöveket és az elzárókat is ellenőrizzük."],
      ["Javítás vagy csere", "Előfordul, hogy egy tömítés cseréje elég. Ha a szifon teste repedt, megmérjük a helyét, hogy az új darab a fiók mögött is elférjen. A végén teleengedjük a medencét, majd leengedés közben ellenőrizzük a kötéseket."],
      ["Fürdőszoba-felújítás", "Ha a kád helyére zuhanyzót tervez, még a burkolás előtt ellenőrizzük, hol fér el a lefolyó. A csap és a mosdó magasságát a kiválasztott szerelvényekhez igazítjuk.", "furdoszoba"],
      ["Konyhai vízszerelés", "Ha a mosogató másik falra kerül, még a konyhabútor megrendelése előtt nézzük meg a vízvezeték és a lefolyó útját. A tervezett gépek helyét is jelölje az alaprajzon.", "konyha"],
    ],
    faq: [
      ["Mit írjak, ha a falon látok egy nedves foltot?", "Írja meg, melyik helyiségben van, változik-e a mérete, és mi található a fal másik oldalán. A folt helyéből önmagában még nem derül ki, hol szivárog a víz."],
      ["Hozhatom a saját csaptelepemet?", "Igen. A vásárlás előtt érdemes egyeztetni a rögzítés módját és a bekötőcsövek hosszát. Ha már megvette, írja meg a típust."],
      ["Folyik a WC-tartály. Az egészet ki kell cserélni?", "A töltőszelep vagy a leeresztőszelep tömítése is okozhatja. A tartály típusa és az alkatrészek elérhetősége alapján derül ki, mi cserélhető külön."],
      ["Ki kell bontani a mosogató alatti szekrényt?", "A legtöbb szifon az ajtó felől elérhető. Jelezze, ha fiók, beépített szűrő vagy szemetes takarja a csöveket."],
      ["Társasházban kivel egyeztessek a vízelzárásról?", "Ha a javításhoz több lakás vízellátását is szüneteltetni kell, a közös képviselővel vagy a gondnokkal kell időpontot egyeztetni."],
    ],
    examples: ["Fürdőszoba-felújítás", "Konyha átalakítása", "Vízszerelés"],
  },
  gazszereles: {
    photo: "keszulek",
    lead: "Készülékcsere vagy konyhaátalakítás előtt egyeztessünk a meglévő gázvezetékről és az új készülék helyéről.",
    urgent: "Gázszagot érez?",
    hint: "Azonnal hívja a területileg illetékes földgázelosztót. Gázszivárgás bejelentésére az ajánlatkérő nem használható.",
    heading: "Mi változik a készülék cseréjével?",
    body: [
      ["A meglévő készülék", "Az egyeztetéshez írja meg, milyen készülék van most a lakásban, és mire cserélné. Ha tudja a gyártót és a típust, azt is adja meg."],
      ["Helyszíni felmérés", "Megnézzük a készülék körüli helyet és a csatlakozásokat. Egy azonos helyre tervezett cserénél is eltérhet a bekötés magassága. Ezt még a konyhaszekrény méretezése előtt érdemes tisztázni."],
      ["A munka határai", "Külön egyeztetjük a vezeték átalakítását és a készülék beüzemelését. Az ajánlatból derüljön ki, melyik feladatot ki végzi, és az ügyintézésből mi tartozik bele."],
    ],
    faq: [
      ["Milyen adatokat készítsek elő kazáncseréhez?", "A régi és a tervezett készülék típusa mellett írja meg, hol van a kazán, és ugyanoda kerülne-e az új."],
      ["Mikor szóljak, ha áthelyezném a gáztűzhelyet?", "Még a konyhabútor véglegesítése előtt. A felméréshez hasznos a mostani és a tervezett elrendezés a készülék helyével."],
      ["A gázvezeték áthelyezése is benne van a készülékcserében?", "Az áthelyezést külön tüntetjük fel az ajánlatban. A nyomvonalat és a szükséges munkákat a helyszínen lehet pontosítani."],
      ["Kell már kiválasztott készülék a felméréshez?", "Az első egyeztetéshez elég, ha tudja, milyen célra használná a készüléket. A bekötés pontosításához már a kiválasztott modell adatai kellenek."],
      ["Hogyan derül ki, ki végzi a beüzemelést?", "A típus ismeretében egyeztetjük a beüzemelést végző szakembert. Kérje, hogy a neve és a beüzemelés díja is szerepeljen az ajánlatban."],
    ],
    examples: ["Gázszerelés"],
  },
  futesszereles: {
    photo: "radiator",
    lead: "Ha egy szoba hideg marad, vagy az egész lakásban leállt a fűtés, más-más helyen érdemes keresni a hibát. Radiátorcserét és új fűtési körök kialakítását is vállaljuk.",
    urgent: "Az egész lakásban leállt a fűtés?",
    hint: "Híváskor mondja el, van-e meleg víz, és lát-e hibakódot a kijelzőn. Ha sürgős a javítás, telefonon egyeztessünk.",
    heading: "Egy radiátor hideg, vagy mindegyik?",
    body: [
      ["Egyetlen hideg szoba", "Megnézzük, hogyan melegszik a többi radiátor, majd ellenőrizzük a hideg radiátor szelepét és a víz áramlását. A vizsgálat után tudjuk megmondani, elég-e a beállítás, vagy alkatrész kell."],
      ["Radiátorcsere", "A radiátor szélességén túl a csövek távolsága és az ablakpárkány magassága is számít. Megmérjük a rendelkezésre álló helyet, és egyeztetjük, szükséges-e a csövek áthelyezése."],
      ["Padlófűtés", "Az alaprajzon jelöljük ki a fűtendő felületeket. A csövek helyét és a padló rétegeit a betonozás előtt kell összehangolni a többi kivitelezővel.", "padlofutes"],
    ],
    faq: [
      ["Mit mondjak, ha csak az egyik radiátor hideg?", "Melyik szobában van, mikor kezdődött a hiba, és melegszik-e a radiátor egy része? Azt is jelezze, ha nemrég szereltek a rendszeren."],
      ["Milyen méretek kellenek radiátorcseréhez?", "Ha megvannak, írja meg a régi radiátor szélességét és magasságát, valamint hogy alul vagy oldalt csatlakoznak a csövek."],
      ["Lehet fűtési szezonban radiátort cserélni?", "Attól függ, külön elzárható-e a radiátor. Közös fűtésnél az üzemeltetővel is egyeztetni kellhet a leállásról."],
      ["Elég csak a termosztátfejet cserélni?", "Ha a fej hibás, a szeleptest maradhat. Ha maga a szelep szorul vagy szivárog, annak a javítását is meg kell tervezni."],
      ["Mikor keressek szerelőt padlófűtéshez?", "Amikor már megvan a helyiségek alaprajza, de még lehet változtatni a padló rétegrendjén és az osztó helyén."],
    ],
    examples: ["Fűtésszerelés", "Házépítés"],
  },
}
