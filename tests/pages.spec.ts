import {test, expect} from "@playwright/test"

const serviceLayout = "nyito leiras elonyok arak gyik velemenyek kapcsolat munkaink felujitas"
const layouts: Record<string,string> = {
  "/szolgaltatasok":"nyito szolgaltatasok elonyok arak velemenyek kapcsolat munkaink felujitas",
  "/szolgaltatasok/vizszereles":serviceLayout,
  "/szolgaltatasok/gazszereles":serviceLayout,
  "/szolgaltatasok/futesszereles":serviceLayout,
  "/rolunk":"nyito tortenet elonyok velemenyek kapcsolat munkaink felujitas",
  "/munkaink":"nyito munkaink elonyok velemenyek kapcsolat",
  "/arak":"nyito arak munkaink velemenyek kapcsolat",
  "/kapcsolat":"nyito kapcsolat velemenyek munkaink felujitas",
  "/adatkezeles":"",
}

for(const [route,layout] of Object.entries(layouts)) {
  test(route + " · tartalom, belső linkek, elrendezés",async({page},info)=>{
    const errors:string[] = []
    page.on("pageerror",error=>errors.push(error.message))
    await page.emulateMedia({reducedMotion:"reduce"})
    expect((await page.goto(route))?.status()).toBe(200)
    await expect(page.locator("h1")).toHaveCount(1)
    await expect(page.locator("footer")).toBeVisible()
    await expect(page.locator('meta[name=robots]')).toHaveAttribute("content",/noindex/)
    const sections = await page.locator("main > section").evaluateAll(nodes=>nodes.map(node=>node.id))
    expect(sections.join(" ")).toBe(layout)
    if(layout) {
      await expect(page.locator(".quote a")).toHaveAttribute("href","/adatkezeles")
      await expect(page.locator("#nav a.button")).toHaveAttribute("href", "tel:+36301234567")
      await page.locator("#quote-service").scrollIntoViewIfNeeded()
      await expect(page.locator("#quote-service")).toBeInViewport()
      await page.goto(route)
      await page.evaluate(()=>window.scrollTo(0,0))
    } else await expect(page.locator(".privacy section")).toHaveCount(7)
    const internal = await page.locator("a[href]").evaluateAll(nodes =>
      nodes.map(a=>new URL((a as HTMLAnchorElement).href)).filter(url=>url.origin===location.origin)
        .map(url=>({path:url.pathname,hash:url.hash})))
    for(const {path,hash} of internal) {
      expect(["/",...Object.keys(layouts)]).toContain(path)
      if(hash && path===route) await expect(page.locator(hash)).toHaveCount(1)
    }
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode()}))
    })
    await page.screenshot({path:"test-results/"+info.project.name+route.replaceAll("/","-")+".jpg",fullPage:true,quality:84})
    for(const width of [320,375,430,760,768,991,1024,1200,1440]) {
      await page.setViewportSize({width,height:844})
      expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth), route+" "+width).toBe(width)
    }
    expect(errors).toEqual([])
    if(route==="/munkaink" || route==="/arak") await expect(page.locator("#munkaink button[aria-label^=Nagyítás]")).toHaveCount(route==="/munkaink" ? 9 : 3)
    if(route==="/arak" || route==="/kapcsolat") {
      const rating = page.locator("#nyito .rating-static")
      await expect(rating).toBeVisible()
      await expect(rating).not.toHaveAttribute("href")
      await expect(rating.locator("svg")).toHaveCount(1)
    }
    if(route==="/kapcsolat") {
      const rating = page.locator("#nyito .rating-static")
      await expect(rating).toBeVisible()
      await expect(rating).not.toHaveAttribute("tabindex")
      await expect(rating.locator("a, button, [role=link], [tabindex]")).toHaveCount(0)
      await expect(rating.locator("svg")).toHaveCount(1)
    }
    await expect(page.locator('a[href^="/velemenyek"]')).toHaveCount(0)
    await expect(page.locator(".caption")).toHaveCount(0)
  })
}

test("A Kapcsolat oldalon az ajánlatkérő mobilon az elérhetőségek fölött van", async ({page, isMobile}) => {
  await page.goto("/kapcsolat")
  const contact = page.locator("#kapcsolat")
  const form = contact.getByRole("form", {name:"Ajánlatkérés"})
  const details = contact.getByRole("heading", {name:"Elérhetőségeink"}).locator("..")
  await expect(form).toBeVisible()
  const formBox = (await form.boundingBox())!
  const detailsBox = (await details.boundingBox())!
  if (isMobile) {
    await expect(contact.locator(":scope > :first-child")).toHaveAttribute("id", "ajanlat")
    expect(formBox.y + formBox.height).toBeLessThan(detailsBox.y)
  } else {
    expect(detailsBox.x + detailsBox.width).toBeLessThan(formBox.x)
    expect(detailsBox.y).toBeCloseTo(formBox.y)
  }
})

for(const [index, title] of ["Vízszerelés","Gázszerelés","Fűtésszerelés"].entries()) {
  test(title+" · részletező, GYIK és előtöltés",async({page,isMobile})=>{
    await page.emulateMedia({reducedMotion:"reduce"})
    await page.goto(index === 0 ? "/" : "/szolgaltatasok")
    const card = page.locator("#szolgaltatasok article").nth(index)
    if (isMobile) await card.getByRole("button").tap()
    else await card.hover()
    await card.getByRole("link", {name: title + " részletei"}).click()
    await expect(page.locator("h1")).toHaveText(title)
    await expect(page.locator("#quote-service")).toHaveValue(title)
    await expect(page.locator("#gyik details")).toHaveCount(5)
    for(const item of await page.locator("#gyik details").all()){
      await item.locator("summary").click()
      await expect(item.locator("p")).toBeVisible()
    }
    const form=page.locator("#leiras form")
    await expect(page.locator("#sos form")).toHaveCount(0)
    if (index === 1) {
      await expect(page.locator("#sos .light")).toHaveAttribute("href",/mvmnext\.hu/)
      await expect(page.locator("#sos")).toContainText("Gázszivárgás bejelentésére az ajánlatkérő nem használható.")
      await expect(form).toContainText("Tervezett gázszerelés")
    }
    await form.getByRole("button").click()
    await expect(form.locator(".error")).toHaveCount(2)
    await expect(form.getByLabel("Település")).toBeFocused()
    if (index === 0) {
      const contact = form.getByLabel("Telefonszám vagy e-mail-cím")
      await contact.fill("hibás")
      await form.getByRole("button").click()
      await expect(form).toContainText("Adjon meg egy telefonszámot vagy e-mail-címet.")
      await contact.fill("teszt@example.com")
      await expect(page.locator("#quote-contact")).toHaveValue("teszt@example.com")
    }
    await form.getByLabel("Település").fill("Tesztváros")
    await form.locator("textarea").fill("A munka leírása")
    await form.getByRole("button").click()
    await expect(page.locator("#quote-town")).toHaveValue("Tesztváros")
    await expect(page.locator("#quote-message")).toHaveValue("A munka leírása")
    await expect(page.locator("#quote-contact")).toBeFocused()
  })
}
