import { expect, test } from "@playwright/test"

test("A főoldali előnysáv leírása áll, az ikonok balra futnak vezérlőgomb nélkül", async ({ page, isMobile }) => {
  await page.goto("/#elonyok")
  const strip = page.locator("#elonyok")
  await expect(strip.getByRole("button")).toHaveCount(0)
  await expect(strip.getByRole("listitem")).toHaveCount(6)
  await page.evaluate(() => document.fonts.ready)
  const text = strip.locator("p")
  // A horgonylinkre görgetés közben is ugyanabban a képkockában mérjünk.
  const [intro, ticker] = await strip.evaluate(section =>
    [section.querySelector("p")!, section.querySelector("ul")!.parentElement!.parentElement!.parentElement!].map(el => {
      const {x, y, width, height} = el.getBoundingClientRect()
      return {x, y, width, height}
    }))
  if (isMobile) expect(intro.y + intro.height).toBeLessThan(ticker.y)
  else expect(intro.x + intro.width).toBeLessThan(ticker.x)

  const track = strip.locator("ul").first().locator("..")
  const offset = () => track.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m41)
  const start = await offset()
  await expect.poll(offset).toBeLessThan(start - 2)
  expect((await text.boundingBox())?.x).toBe(intro.x)
  await strip.locator("ul").first().locator("../..").hover()
  await expect(track).toHaveCSS("animation-play-state", "running")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(track).toHaveCSS("animation-name", "none")
  await expect(strip.getByRole("button")).toHaveCount(0)
  await expect(strip.locator("li:visible")).toHaveCount(6)
  expect(await strip.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
})

test("Az aloldali előnycímkék nem kattinthatók és hoverre nem változnak", async ({page}) => {
  await page.goto("/munkaink")
  const strip = page.getByRole("region", {name:"Miért válasszon minket?"})
  await expect(strip.locator("a, button, [tabindex]")).toHaveCount(0)
  const labels = strip.locator(".highlight")
  await expect(labels).toHaveCount(3)
  const first = labels.first()
  await expect(first).toContainText("Kiszállás")
  const color = await first.evaluate(label => getComputedStyle(label).color)
  await first.hover()
  await expect(first).toHaveCSS("color", color)
  await expect(first).toHaveCSS("cursor", "auto")
})
