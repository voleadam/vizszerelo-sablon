import {test, expect} from "@playwright/test"
import {workExamples} from "../app/content"

test("A meglévő galériák minden oldalon az ajánlatkérőbe töltik a munkát", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"})
  for (const route of ["/", "/munkaink", "/arak", "/kapcsolat", "/szolgaltatasok", "/rolunk",
    "/szolgaltatasok/vizszereles", "/szolgaltatasok/gazszereles", "/szolgaltatasok/futesszereles"]) {
    await page.goto(route)
    const cards = page.locator("#munkaink .work-card")
    for (const card of await cards.all()) {
      const title = await card.locator("h3").innerText()
      const original = workExamples.find(work => work.title === title)!
      await expect(card.locator("img")).toHaveAttribute("src", new RegExp(encodeURIComponent(original.image)))
      await expect(card).toHaveAttribute("href", "#ajanlat")
      await card.click()
      await expect(page.locator("#quote-service")).toHaveValue(original.service)
      await expect(page.locator("#ajanlat")).toBeInViewport()
    }
  }
})
