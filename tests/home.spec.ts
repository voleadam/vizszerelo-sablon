import {expect, test} from "@playwright/test"

test("Főoldal és képek", async ({page},testInfo) => {
  const errors: string[] = []
  page.on("pageerror", e => errors.push(e.message))
  await page.goto("/")
  await expect(page.locator("h1")).toHaveText("Víz-, gáz- és fűtésszerelés")
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(img => {
      img.loading = "eager"
      return img.decode()
    }))
  })
  const file = "test-results/" + testInfo.project.name
  await page.screenshot({path:file + ".jpg", quality:92})
  await page.screenshot({path:file + "-full.jpg", quality:87,fullPage:true})
  expect(errors).toEqual([])
  for (const width of [320,360,375,390,430,600,768,990,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:844})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth), String(width)).toBe(width)
  }
})

test("Navigáció, mobilmenü és a hat kérdés billentyűzettel", async ({page,isMobile}) => {
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/")
  if (isMobile) {
    const menu = page.locator("header button")
    await menu.click()
    await expect(menu).toHaveAttribute("aria-expanded","true")
    await page.keyboard.press("Escape")
    await expect(menu).toHaveAttribute("aria-expanded","false")
    await menu.click()
  }
  await page.locator("header").getByText("Rólunk").click()
  await expect(page).toHaveURL(/\/rolunk$/)
  if (isMobile) await expect(page.locator("#nav")).toBeHidden()
  await page.locator("footer").getByText("Gyakori kérdések").click()
  await expect(page.locator("#gyik h2")).toBeInViewport()
  if (isMobile) await expect(page.locator("#nav")).toBeHidden()
  const items = page.locator("details")
  await expect(items).toHaveCount(6)
  for(const item of await items.all()) {
    await item.locator("summary").press("Enter")
    await expect(item.locator("p")).toBeVisible()
    await expect(page.locator("details[open]")).toHaveCount(1)
  }
  await items.last().locator("summary").click()
  await expect(page.locator("details[open]")).toHaveCount(0)
  for (const link of await page.locator('a[href^="#"]').all()) {
    const id = await link.getAttribute("href")
    await expect(page.locator(id!)).toHaveCount(1)
  }
})

test("Hívógombok és az előnézeti ablak",async({page})=>{
  await page.goto("/")
  const buttons = page.getByText("Hívom a szerelőt", {exact:true})
  await expect(buttons).toHaveCount(2)
  for (const button of await buttons.all()) {
    if(await button.getAttribute("href")) {
      await expect(button).toHaveAttribute("href",/^tel:\+?\d{8,15}$/)
      continue
    }
    await button.click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toContainText("hívás nem indul")
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(button).toBeFocused()
  }
})

test("Projektek előtöltése", async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/")
  const cards = page.locator(".project")
  await expect(cards).toHaveCount(4)
  for(const card of await cards.all()){
    const title = await card.locator("h3, :scope > span:not(.circle)").innerText()
    await card.click()
    await expect(page.locator("#quote-service")).toHaveValue(title)
    await expect(page.locator("#quote-service")).toBeInViewport()
  }
})

test("Rövid űrlap, magyar hibák és beküldés nélkül megőrzött adatok", async({page,context})=>{
  await context.addInitScript(() => {
    let clipboard = ""
    Object.defineProperty(navigator, "clipboard", {value: {
      writeText: async (value: string) => {clipboard = value},
      readText: async () => clipboard,
    }})
  })
  await page.goto("/")
  await page.locator("#nyito").getByRole("button",{name:"Ajánlatot kérek"}).click()
  const quick = page.locator(".quick")
  await quick.scrollIntoViewIfNeeded()
  await page.screenshot({path:"test-results/" + test.info().project.name + "-quick.jpg",quality:88})
  await quick.getByText("Tovább").click()
  await expect(quick.getByText("Válassza ki a munkát.")).toBeVisible()
  await expect(quick.getByText("Adja meg a települést.")).toBeVisible()
  await quick.getByLabel("Szolgáltatás").selectOption("Vízszerelés")
  await quick.getByLabel("Település").fill("Tesztváros")
  await quick.getByText("Tovább").click()
  const quote = page.locator(".quote")
  await expect(quote.getByLabel("Szolgáltatás")).toHaveValue("Vízszerelés")
  await expect(quote.getByLabel("Település")).toHaveValue("Tesztváros")
  const contact = page.locator("#quote-contact")
  await expect(contact).toBeFocused()
  await expect(contact).toBeInViewport()
  await contact.fill("hibas@")
  await quote.locator("button").click()
  await expect(quote.getByText("Adjon meg egy telefonszámot vagy e-mail-címet.")).toBeVisible()
  await expect(quote.getByText("Írja le röviden, milyen munkáról van szó.")).toBeVisible()
  await expect(quote.locator('[role="status"]')).toBeEmpty()
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe("")
  await contact.fill("proba@example.com")
  await quote.locator("textarea").fill("Folyik a csap.")
  const posts:string[]=[]
  page.on("request", r=>{if(r.method()==="POST") posts.push(r.url())})
  const submit = quote.getByRole("button", {name: "Ajánlatot kérek"})
  await expect(submit).toHaveAttribute("type", "submit")
  await submit.click()
  await expect(quote.getByRole("status")).toHaveText("Az ajánlatkérés jelenleg még nem küldhető el.")
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe("")
  await expect(contact).toHaveValue("proba@example.com")
  await expect(quote.locator("textarea")).toHaveValue("Folyik a csap.")
  expect(posts).toEqual([])
})

test("Vágólap nélkül is megmaradnak a megadott adatok", async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(navigator, "clipboard", {value:undefined}))
  await page.goto("/#ajanlat")
  const quote = page.locator(".quote")
  await quote.locator("select").selectOption("Egyéb munka")
  await quote.getByLabel("Település").fill("Tesztváros")
  await quote.getByLabel("Telefonszám vagy e-mail-cím").fill("+36 00 000 0000")
  await quote.locator("textarea").fill("Szivárog a víz.")
  await quote.locator("button").click()
  await expect(quote.getByRole("status")).toHaveText("Az ajánlatkérés jelenleg még nem küldhető el.")
  await expect(quote.locator("textarea")).toHaveValue("Szivárog a víz.")
})

test("Sitemap szerinti sorrend és új szakaszok", async ({page}) => {
  await page.goto("/")
  const ids = await page.locator("section").evaluateAll(sections => sections.map(section => section.id))
  expect(ids).toEqual([
    "nyito", "elonyok", "szolgaltatasok", "velemenyek", "egyeztetes", "tervezes",
    "munkaink", "kiszallas", "arak", "kapcsolat", "rolunk", "gyik", "felujitas",
  ])
  await expect(page.locator("#arak dt")).toHaveCount(3)
  await expect(page.locator("#rolunk img")).toBeVisible()
  await page.locator("#rolunk a").click()
  await expect(page).toHaveURL(/\/rolunk$/)
  await expect(page.locator("#tortenet h2")).toBeVisible()
})

test("A munkapéldák és a település együtt kerülnek az ajánlatkérőbe", async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/#munkaink")
  const work = page.locator(".work-card")
  const services = ["Fürdőszoba-felújítás", "Konyha átalakítása", "Házépítés"]
  for (const [index, service] of services.entries()) {
    await expect(work.nth(index)).toContainText("Illusztráció")
    await work.nth(index).click()
    await expect(page.locator("#quote-service")).toHaveValue(service)
  }
  const area = page.getByRole("form", {name:"Kiszállási helyszín"})
  await area.locator(".town-row button").click()
  await expect(area.getByText("Adja meg a települést.")).toBeVisible()
  await area.locator("input").fill("Tesztváros")
  await area.locator(".town-row button").click()
  await expect(page.locator("#quote-town")).toHaveValue("Tesztváros")
  await expect(page.locator("#quote-service")).toHaveValue("Házépítés")
  await expect(page.locator("#quote-contact")).toBeFocused()
})

test("Az értékelési piszkozat másolható és nem lesz belőle közzétett vélemény", async({page})=>{
  await page.addInitScript(() => {
    let clipboard = ""
    Object.defineProperty(navigator, "clipboard", {value: {
      writeText: async (value: string) => {clipboard = value},
      readText: async () => clipboard,
    }})
  })
  await page.goto("/")
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.locator(".rating-link").click()
  await expect(page.locator("#velemenyek")).toBeInViewport()
  await expect(page.locator(".ticker-track").first()).toHaveCSS("animation-name","none")
  await expect(page.locator(".ticker-group:visible blockquote")).toHaveCount(8)
  await page.getByText("Összes vélemény").click()
  await expect(page).toHaveURL(/\/velemenyek$/)
  const draft = page.getByRole("form",{name:"Vélemény írása"})
  await draft.scrollIntoViewIfNeeded()
  await draft.getByRole("button").click()
  await expect(draft.getByRole("status")).toContainText("Válasszon csillagot")
  await draft.getByLabel("3 csillag").check()
  await expect(draft.getByLabel("3 csillag")).toBeChecked()
  await draft.getByLabel("3 csillag").press("ArrowRight")
  await expect(draft.getByLabel("4 csillag")).toBeChecked()
  await draft.locator("textarea").fill("Playwright ellenőrzés")
  await draft.getByRole("button").click()
  await expect(draft.getByRole("status")).toContainText("kimásolta")
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe("4/5 – Playwright ellenőrzés")
  await expect(page.locator("#velemenyek")).not.toContainText("Playwright ellenőrzés")
})

test("A két véleménysáv ellentétes irányban fut külön leállítógomb nélkül", async ({page}) => {
  await page.goto("/#velemenyek")
  const tracks = page.locator(".ticker-track")
  await expect(tracks).toHaveCount(2)
  await expect(tracks.first()).toHaveCSS("animation-direction","normal")
  await expect(tracks.last()).toHaveCSS("animation-direction","reverse")
  await expect(page.locator("#velemenyek button")).toHaveCount(0)
  await page.locator("#velemenyek .text-link").focus()
  for (const track of await tracks.all()) await expect(track).toHaveCSS("animation-play-state","paused")
})

test("A sötétkék blokkok mindkét sarkában SVG pontminta van", async ({page}) => {
  for (const url of ["/", "/szolgaltatasok/vizszereles"]) {
    await page.goto(url)
    const panels = page.locator(".dark")
    await expect(panels).toHaveCount(url === "/" ? 9 : 2)
    for (const panel of await panels.all()) {
      await expect(panel).toHaveCSS("background-image", /pontok-bal\.svg.*pontok-jobb\.svg/)
    }
  }
})
