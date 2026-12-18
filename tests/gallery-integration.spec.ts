import {test, expect} from "@playwright/test"
import {workExamples} from "../app/content"

test("Kilenc kép, az utolsó részadag és a rács visszazárása", async ({page, isMobile}) => {
  await page.goto("/munkaink")
  const gallery = page.locator("#munkaink")
  const images = gallery.getByRole("button", {name:/^Nagyítás:/})
  await expect(images).toHaveCount(9)
  const columns = isMobile ? 2 : 3
  const positions = await images.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().top))
  expect(positions[0]).toBe(positions[columns - 1])
  expect(positions[columns]).toBeGreaterThan(positions[0])
  await gallery.getByRole("button", {name:"További mutatása"}).click()
  expect(workExamples.length - 9).toBeLessThan(9)
  await expect(images).toHaveCount(workExamples.length)
  await gallery.getByRole("button", {name:"Kevesebb mutatása"}).click()
  await expect(images).toHaveCount(9)
  await expect(gallery.getByRole("button", {name:"További mutatása"})).toBeFocused()
})

test("A képkattintás nagyít, a nyilak léptetnek és az Escape visszaadja a fókuszt", async ({page}) => {
  await page.goto("/munkaink")
  const open = page.getByRole("button", {name:/^Nagyítás:/}).nth(2)
  await open.click()
  const modal = page.getByRole("dialog", {name:"Nagyított munkakép"})
  await expect(modal).toBeVisible()
  await expect(modal.getByRole("status")).toHaveText("3/" + workExamples.length)
  await expect(modal.getByRole("img")).toHaveAttribute("alt", workExamples[2].alt)
  await expect(modal.getByRole("button", {name:"Bezárás"})).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(modal.getByRole("status")).toHaveText("4/" + workExamples.length)
  await modal.getByRole("button", {name:"Előző kép"}).click()
  await page.keyboard.press("ArrowLeft")
  await expect(modal.getByRole("status")).toHaveText("2/" + workExamples.length)
  await modal.getByRole("button", {name:"Következő kép"}).click()
  await expect(modal.getByRole("status")).toHaveText("3/" + workExamples.length)
  await page.keyboard.press("Escape")
  await expect(modal).toBeHidden()
  await expect(open).toBeFocused()
  await expect(page.locator("#quote-service")).toHaveValue("")
  await open.click()
  await modal.getByRole("button", {name:"Bezárás"}).click()
  await expect(open).toBeFocused()
})

test("Az ajánlatkérő külön művelete a teljes és beágyazott galériákban is előtölt", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"})
  for (const route of ["/", "/munkaink", "/arak", "/kapcsolat", "/szolgaltatasok", "/rolunk",
    "/szolgaltatasok/vizszereles", "/szolgaltatasok/gazszereles", "/szolgaltatasok/futesszereles"]) {
    await page.goto(route)
    const gallery = page.locator("#munkaink")
    if (route === "/munkaink") await gallery.getByRole("button", {name:"További mutatása"}).click()
    else await expect(gallery.getByRole("button", {name:"További mutatása"})).toHaveCount(0)
    const actions = gallery.getByRole("link", {name:/ajánlatkérés$/})
    expect(await actions.count()).toBeGreaterThan(0)
    if (route !== "/munkaink") expect(await actions.count()).toBeLessThanOrEqual(3)
    for (const action of await actions.all()) {
      await expect(action).toHaveAttribute("href", "#ajanlat")
      const label = (await action.getAttribute("aria-label"))!
      const example = workExamples.find(work => label === work.alt + " – ajánlatkérés")!
      await action.click()
      await expect(page.locator("#quote-service")).toHaveValue(example.service)
      await expect(page.locator("#ajanlat")).toBeInViewport()
      await expect(page.getByRole("dialog")).toHaveCount(0)
    }
  }
})
