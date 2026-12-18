import {test, expect} from "@playwright/test"
import {workExamples} from "../app/content"

test("Nyolcas mobil és kilences asztali adagok, részadag és visszazárás", async ({page, isMobile}) => {
  await page.goto("/munkaink")
  const gallery = page.locator("#munkaink")
  const images = gallery.getByRole("button", {name:/^Nagyítás:/})
  const batchSize = isMobile ? 8 : 9
  await expect(images).toHaveCount(batchSize)
  const columns = isMobile ? 2 : 3
  const positions = await images.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().top))
  expect(positions[0]).toBe(positions[columns - 1])
  expect(positions[columns]).toBeGreaterThan(positions[0])
  const more = gallery.getByRole("button", {name:"További mutatása"})
  for (let loaded = batchSize; loaded < workExamples.length; loaded += batchSize) {
    await more.click()
    await expect(images).toHaveCount(Math.min(loaded + batchSize, workExamples.length))
  }
  await gallery.getByRole("button", {name:"Kevesebb mutatása"}).click()
  await expect(images).toHaveCount(batchSize)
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
  const enlarged = modal.getByRole("img")
  const thumbnailWidth = (await open.boundingBox())!.width
  await expect.poll(() => enlarged.evaluate((img: HTMLImageElement) => {
    const {width, height} = img.getBoundingClientRect()
    return img.naturalHeight ? Math.min(width, height * img.naturalWidth / img.naturalHeight) : 0
  })).toBeGreaterThan(thumbnailWidth * 1.5)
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

test("A galériaképek alatt nincs ajánlatkérő gomb", async ({page}) => {
  for (const route of ["/", "/munkaink", "/arak", "/kapcsolat", "/szolgaltatasok", "/rolunk",
    "/szolgaltatasok/vizszereles", "/szolgaltatasok/gazszereles", "/szolgaltatasok/futesszereles"]) {
    await page.goto(route)
    const gallery = page.locator("#munkaink")
    if (route === "/munkaink") await gallery.getByRole("button", {name:"További mutatása"}).click()
    await expect(gallery.getByRole("link", {name:/ajánlatkérés$/})).toHaveCount(0)
    await expect(gallery.getByRole("button", {name:/ajánlatot kérek/i})).toHaveCount(0)
    expect(await gallery.getByRole("button", {name:/^Nagyítás:/}).count()).toBeGreaterThan(0)
  }
})
