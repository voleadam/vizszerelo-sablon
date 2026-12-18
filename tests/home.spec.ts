import {expect, test} from "@playwright/test"

test("Főoldal és képek", async ({page},testInfo) => {
  const errors: string[] = []
  page.on("pageerror", e => errors.push(e.message))
  await page.goto("/")
  await expect(page.locator("h1")).toHaveText("Víz-, gáz- és fűtésszerelés")
  await expect(page.locator(".lead > img")).toHaveAttribute("src", /hero-vizfix\.webp/)
  await expect(page.locator("#felujitas")).toHaveCSS("background-image", /final-cta-original\.webp/)
  expect((await page.request.get("/kepek/final-cta-original.webp")).ok()).toBe(true)
  await expect(page.locator(".sos-form button")).toBeEnabled()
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
    const menuLinks = await page.locator("#nav div > a").evaluateAll(links =>
      links.map(link => link.getBoundingClientRect().toJSON()))
    expect(menuLinks.length).toBeGreaterThan(1)
    for (let i = 0; i < menuLinks.length; i++) {
      expect(menuLinks[i].height).toBeGreaterThanOrEqual(48)
      if (i > 0) expect(menuLinks[i].top - menuLinks[i - 1].bottom).toBeGreaterThanOrEqual(10)
    }
    await page.keyboard.press("Escape")
    await expect(menu).toHaveAttribute("aria-expanded","false")
    await menu.click()
  }
  await page.locator("header").getByText("Rólunk").click()
  await expect(page).toHaveURL(/\/rolunk$/)
  if (isMobile) await expect(page.locator("#nav")).toBeHidden()
  const footer = page.locator("footer")
  await expect(footer.getByRole("navigation")).toHaveCount(2)
  await expect(footer.getByRole("link", {name:"Projektválasztó"})).toHaveCount(0)
  await expect(footer.locator(".footer-line").getByRole("link", {name:"Adatkezelési tájékoztató"})).toHaveAttribute("href", "/adatkezeles")
  await page.goto("/#gyik")
  await expect(page.locator("#gyik h2")).toBeInViewport()
  if (isMobile) await expect(page.locator("#nav")).toBeHidden()
  const items = page.locator("#gyik details")
  await expect(items).toHaveCount(6)
  for(const item of await items.all()) {
    await item.locator("summary").press("Enter")
    await expect(item.locator("p")).toBeVisible()
    await expect(page.locator("#gyik details[open]")).toHaveCount(1)
  }
  await items.last().locator("summary").click()
  await expect(page.locator("#gyik details[open]")).toHaveCount(0)
  for (const link of await page.locator('a[href^="#"]').all()) {
    const id = await link.getAttribute("href")
    await expect(page.locator(id!)).toHaveCount(1)
  }
})

test("Hívógombok és az előnézeti ablak",async({page})=>{
  await page.goto("/")
  const buttons = page.getByText("Hívom a szerelőt", {exact:true})
  await expect(buttons).toHaveCount(1)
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

test("A rövid űrlap ellenőriz és csak visszaigazolás után jelez sikert", async ({page}) => {
  await page.goto("/")
  const form = page.locator(".sos-form")
  await form.getByRole("button", {name:"Küldés"}).click()
  await expect(form.locator(".error")).toHaveCount(4)
  await form.getByLabel("Név").fill("Teszt Elek")
  await form.getByLabel("Telefonszám").fill("+36 30 123 4567")
  await form.getByLabel("Helyszín").fill("Tesztváros")
  await form.getByLabel("Probléma").fill("Folyik a csap")
  let count = 0
  await page.route("**/api/gyors-ajanlat", async route => {
    count++
    expect(route.request().postDataJSON()).toEqual({name:"Teszt Elek", phone:"+36 30 123 4567", town:"Tesztváros", message:"Folyik a csap"})
    await route.fulfill(count === 1 ? {status:503, json:{accepted:false}} : {status:200, json:{accepted:true}})
  })
  await form.getByRole("button", {name:"Küldés"}).click()
  await expect(form.getByRole("status")).toContainText("nem sikerült")
  await expect(form.getByLabel("Név")).toHaveValue("Teszt Elek")
  await expect(form.getByLabel("Probléma")).toBeEditable()
  await form.getByRole("button", {name:"Küldés"}).click()
  await expect(form.getByRole("status")).toContainText("megkaptuk")
  await expect(form.getByLabel("Probléma")).not.toBeEditable({timeout:1000})
  await expect(page).toHaveURL(/\/$/)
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

test("A főoldal és az aloldalak mobil szekciótávolsága", async ({page}) => {
  await page.setViewportSize({width:390, height:844})
  await page.goto("/")
  await expect(page.locator("#kiszallas")).toHaveCSS("padding-top", "76px")
  await page.goto("/munkaink")
  await expect(page.locator("main > #munkaink")).toHaveCSS("margin-bottom", "76px")
  await page.setViewportSize({width:1440, height:960})
  await expect(page.locator("main > #munkaink")).not.toHaveCSS("margin-bottom", "76px")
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

test("A település átkerül az ajánlatkérőbe", async({page,isMobile})=>{
  if (isMobile) await page.setViewportSize({width:320,height:780})
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/#kiszallas")
  const area = page.getByRole("form", {name:"Kiszállási helyszín"})
  if (isMobile) {
    const cards = await area.locator("button.town-card").evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect().toJSON()))
    expect(cards[0].top).toBe(cards[1].top)
    expect(cards[2].top).toBe(cards[3].top)
    expect(cards[1].left).toBeGreaterThan(cards[0].right)
    expect(cards[2].top).toBeGreaterThan(cards[0].top)
    const formWidth = (await area.boundingBox())!.width
    expect((await area.locator(".custom-town").boundingBox())!.width).toBeCloseTo(formWidth)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  }
  await area.locator(".town-row button").click()
  await expect(area.getByText("Adja meg a települést.")).toBeVisible()
  await area.locator("input").fill("Tesztváros")
  await area.locator(".town-row button").click()
  await expect(page.locator("#quote-town")).toHaveValue("Tesztváros")
  await expect(page.locator("#quote-service")).toBeFocused()
})

test("A véleményszakasz ajánlatkérésre vezet", async ({page}) => {
  await page.goto("/")
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/#velemenyek")
  await expect(page.locator("#velemenyek")).toBeInViewport()
  await expect(page.locator(".ticker-track").first()).toHaveCSS("animation-name", "none")
  await expect(page.locator(".ticker-group:visible blockquote")).toHaveCount(8)
  await expect(page.locator("#velemenyek .text-link")).toHaveAttribute("href", "/kapcsolat#ajanlat")
  await expect(page.locator('a[href^="/velemenyek"]')).toHaveCount(0)
  await page.locator("#velemenyek .text-link").click()
  await expect(page).toHaveURL(/\/kapcsolat#ajanlat$/)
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
    await expect(panels).toHaveCount(url === "/" ? 8 : 2)
    for (const panel of await panels.all()) {
      await expect(panel).toHaveCSS("background-image", /pontok-bal\.svg.*pontok-jobb\.svg/)
    }
  }
})

test("A demó láblécében nincs fotólicenc-blokk, az új képek elérhetők", async ({page}) => {
  await page.goto("/munkaink")
  const footer = page.locator("footer")
  await expect(footer.getByText("Fotók és licencek")).toHaveCount(0)
  await expect(footer.getByRole("link", {name:"Adatkezelési tájékoztató"})).toHaveAttribute("href", "/adatkezeles")
  for (const [file, alt] of [
    ["padlofutes-csovek.webp", "Padlófűtés csövei bütykös fektetőlemezen"],
    ["gazmerok.webp", "Kültéri gázmérők és a hozzájuk csatlakozó vezetékek"],
  ]) {
    await expect(page.getByRole("img", {name:alt, exact:true})).toHaveCount(1)
    expect((await page.request.get("/kepek/" + file)).ok()).toBe(true)
  }
})
