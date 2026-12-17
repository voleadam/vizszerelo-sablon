import { expect, test } from "@playwright/test"

test("A főoldali előnysáv leírása áll, az ikonok balra futnak és megállíthatók", async ({ page, isMobile }) => {
  await page.goto("/#elonyok")
  const strip = page.locator("#elonyok")
  const control = strip.getByRole("button", { name: "Előnyök megállítása" })
  await expect(control).toBeEnabled()
  await expect(strip.getByRole("listitem")).toHaveCount(6)
  await page.evaluate(() => document.fonts.ready)
  const text = strip.locator("p")
  // A horgonylinkre görgetés közben is ugyanabban a képkockában mérjünk.
  const [intro, ticker] = await strip.locator("p, button").evaluateAll(elements =>
    elements.map(el => {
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
  if (isMobile) await control.tap()
  else await control.press("Enter")
  await expect(track).toHaveCSS("animation-play-state", "paused")
  await strip.getByRole("button", { name: "Előnyök folytatása" }).press("Space")
  await expect(track).toHaveCSS("animation-play-state", "running")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(track).toHaveCSS("animation-name", "none")
  await expect(strip.getByRole("button")).toHaveCount(0)
  await expect(strip.locator("li:visible")).toHaveCount(6)
  expect(await strip.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
})
