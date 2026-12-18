import { expect, test } from "@playwright/test"

const sections = [
  ["/szolgaltatasok/vizszereles", "#leiras", ".service-form", ".service-copy"],
  ["/szolgaltatasok/gazszereles", "#leiras", ".service-form", ".service-copy"],
  ["/szolgaltatasok/futesszereles", "#leiras", ".service-form", ".service-copy"],
  ["/", "#gyik", "div:first-child", ".frame"],
  ["/rolunk", "#tortenet .breakdown", "div:first-child", "ol"],
  ["/arak", "#arak .price-columns", "div:first-child", "dl"],
] as const

for (const [route, block, fixed, flowing] of sections) {
  test(route + " · a rögzítés a kétoszlopos rész végéig tart", async ({page, isMobile}) => {
    await page.emulateMedia({reducedMotion: "reduce"})
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    const group = page.locator(block)
    const column = group.locator(":scope > " + fixed)
    const list = group.locator(":scope > " + flowing)
    await expect(column).toHaveCSS("position", isMobile ? "static" : "sticky")
    if (block === "#leiras") await expect(page.locator("#nyito + #leiras")).toHaveCount(1)
    if (block === "#gyik") await list.locator("summary").first().press("Enter")
    const header = await page.locator("header").evaluate(el => el.getBoundingClientRect().bottom)
    await group.evaluate((el, top) => {
      window.scrollBy(0, el.getBoundingClientRect().top + parseFloat(getComputedStyle(el).paddingTop) - top)
    }, header + 16)
    const read = () => group.evaluate((el, selectors) => selectors.map(selector => {
      const item = el.querySelector(":scope > " + selector)!
      const {top, left, bottom, right} = item.getBoundingClientRect()
      return {top, left, bottom, right}
    }), [fixed, flowing])
    const [start, other] = await read()
    await page.evaluate(() => scrollBy(0, 100))
    const [mid, moved] = await read()
    expect(other.top - moved.top).toBeCloseTo(100, 0)
    if (isMobile) {
      expect((start.left + start.right) / 2).toBeCloseTo((other.left + other.right) / 2, 0)
      expect(block === "#leiras" ? start.top >= other.bottom : other.top >= start.bottom).toBe(true)
      expect(start.top - mid.top).toBeCloseTo(100, 0)
    } else {
      expect(block === "#leiras" ? start.left >= other.right : start.right <= other.left).toBe(true)
      expect(mid.top).toBe(header + 16)
      expect(mid.bottom).toBeLessThanOrEqual(page.viewportSize()!.height)
      await list.evaluate(el => scrollBy(0, el.getBoundingClientRect().bottom - 250))
      const [end, last] = await read()
      expect(end.top).toBeLessThan(mid.top)
      expect(end.bottom).toBeCloseTo(last.bottom, 0)
    }
  })
}

test("A hat ikon egyedi, a címkék elkülönülnek a mezőktől és a jelvényektől", async ({page}) => {
  await page.goto("/")
  const symbols = page.locator('#szolgaltatasok article svg.lucide[width="30"]')
  await expect(symbols).toHaveCount(6)
  expect(await symbols.evaluateAll(nodes => new Set(nodes.map(el => el.innerHTML)).size)).toBe(6)
  const tags = page.locator("main .tag")
  expect(await tags.count()).toBeGreaterThan(6)
  await expect(tags.locator(":scope > span > svg")).toHaveCount(await tags.count())
  await expect(page.locator("form .tag, nav .tag, .rating-link .tag")).toHaveCount(0)
})
