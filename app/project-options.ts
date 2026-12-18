export const uncertain = "Még nem tudom, egyeztetnék"
export const unknownDetail = "Még nem tudom"
export const beforeMeter = "Vízóra előtti szakasz is érintett lehet"
export const timings = ["A következő két hétben", "Egy hónapon belül", "Később", "Még csak tervezem"]

const fixtures = {
  question: "Mihez kell kiállást kialakítani vagy áthelyezni?",
  options: ["Mosdó", "WC", "Kád", "Zuhany", "Mosógép"],
}
const kitchen = {
  question: "Mihez kell bekötés vagy kiállás?",
  options: ["Mosogató", "Mosogatógép", "Vízszűrő", "Vízbekötést igénylő hűtő"],
}
const rooms = {
  question: "Mely helyiségeket érinti a munka?",
  options: ["Fürdőszoba", "Külön WC", "Konyha", "Mosókonyha vagy háztartási helyiség", "Kültér"],
}
const line = {
  question: "Mit érint a munka?",
  options: ["Vízóra utáni vezeték", "Épületbe belépő szakasz", beforeMeter],
}
type Details = { question: string; options: string[] }
export const projectOptions: Record<string, Record<string, Details>> = {
  "Fürdőszoba-felújítás": {
    "Teljes víz- és lefolyóhálózat kialakítása vagy cseréje": fixtures,
    "Kiállások áthelyezése vagy bővítése": fixtures,
    "Csak szanitercsere": {
      question: "Mit szeretne cserélni?",
      options: ["Mosdó", "WC", "Kád", "Zuhany vagy zuhanytálca", "Csaptelep"],
    },
  },
  "Konyha átalakítása": {
    "Bekötés a meglévő helyre": kitchen,
    "Kiállások áthelyezése vagy bővítése": kitchen,
    "Új konyha víz- és lefolyóhálózata": kitchen,
  },
  "Házépítés": {
    "Teljes belső víz- és lefolyóhálózat": rooms,
    "Csak kiállások kialakítása": rooms,
    "Szaniterek és készülékek bekötése": rooms,
  },
  "Vízbekötés": {
    "Új vezeték a telektől az épületig": line,
    "Meglévő vezeték cseréje": line,
    "Új bekötési pont meglévő hálózatról": {
      question: "Mihez kell új bekötés?",
      options: ["Kerti csap", "Melléképület", "Háztartási vagy egyéb berendezés"],
    },
  },
}

export const projects = Object.keys(projectOptions)
export function scopes(project: string) {
  return projects.includes(project) ? [...Object.keys(projectOptions[project]), uncertain] : []
}
export function detailsFor(project: string, scope: string): Details {
  if (!scopes(project).includes(scope) || scope === uncertain) {
    return { question: "Mit tud már a tervezett munkáról?", options: [] }
  }
  const { question, options } = projectOptions[project][scope]
  return { question, options: [...options, unknownDetail] }
}
