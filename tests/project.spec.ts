import { expect, test } from "@playwright/test"
import { beforeMeter, projects, scopes, uncertain, unknownDetail } from "../app/project-options"
import { blank } from "../app/project-request"

const branches = [
  ["Mosógép", "Mosógép", "Csaptelep"],
  ["Mosogatógép", "Mosogatógép", "Mosogatógép"],
  ["Kültér", "Kültér", "Kültér"],
  [beforeMeter, beforeMeter, "Kerti csap"],
]

for (const [i, project] of projects.entries()) {
  test(project + " – mindhárom terjedelem és a bizonytalan ág", async ({page}) => {
    await page.emulateMedia({reducedMotion:"reduce"})
    await page.goto("/#tervezes")
    const form = page.getByRole("form", {name:"Tervezett munka"})
    const next = form.getByRole("button", {name:"Tovább"})
    const back = form.getByRole("button", {name:"Vissza"})
    await form.getByRole("button", {name:project}).press("Enter")
    await expect(form.locator("h3")).toBeFocused()
    await next.click()
    await expect(form.getByRole("radio").first()).toBeFocused()
    for (const [j, detail] of branches[i].entries()) {
      await form.getByRole("radio").nth(j).check()
      await next.click()
      await expect(form.locator("h3")).toBeFocused()
      await expect(form.locator("textarea")).toHaveValue("")
      await expect(form.locator(":checked")).toHaveCount(0)
      await form.getByLabel(detail).check()
      await form.getByRole("checkbox", {checked:false}).first().check()
      await expect(form.locator(":checked")).toHaveCount(2)
      await form.getByLabel(unknownDetail).check()
      await expect(form.locator(":checked")).toHaveCount(1)
      await form.getByLabel(detail).check()
      await expect(form.getByLabel(unknownDetail)).not.toBeChecked()
      await form.locator("textarea").fill("Teszt")
      await back.click()
      await next.click()
      await expect(form.getByLabel(detail)).toBeChecked()
      await expect(form.locator("textarea")).toHaveValue("Teszt")
      await back.click()
    }
    await form.getByLabel(uncertain).check()
    await next.click()
    await expect(form.getByRole("checkbox")).toHaveCount(0)
    await expect(form.locator("textarea")).toHaveValue("")
    await form.getByRole("button", {name:"Kihagyom"}).click()
    await next.click()
    await expect(form.getByLabel("Település")).toBeFocused()
    await form.getByLabel("Település").fill("Budapest")
    await form.getByLabel("Kerület").selectOption("2. kerület")
    await form.getByLabel("Időzítés").selectOption("Később")
    await next.click()
    await expect(form.locator("dl")).toContainText("Budapest, 2. kerület")
    await form.getByLabel("Helyszín szerkesztése").click()
    await form.getByLabel("Település").fill("Érd")
    await expect(form.getByLabel("Kerület")).toHaveCount(0)
    await next.click()
    await expect(form.locator("dl")).not.toContainText("2. kerület")
    await expect(form.locator("dl")).toContainText("Később")
    await form.getByLabel("Részletek szerkesztése").click()
    await form.locator("textarea").fill("Egyeztetést kérek")
    await next.click()
    await next.click()
    await expect(form.locator("dl")).toContainText("Egyeztetést kérek")
    await form.getByLabel("Munka szerkesztése").click()
    await form.getByRole("button", {name:projects[(i+1)%4]}).click()
    await expect(form.locator(":checked")).toHaveCount(0)
    await form.getByRole("radio").first().check()
    await next.click()
    await expect(form.locator("textarea")).toHaveValue("")
    await expect(form.locator(":checked")).toHaveCount(0)
    await expect(page).toHaveURL(/\/#tervezes$/)
  })
}

test("Kapcsolati hibák, elutasítás, újrapróbálás és egyszeri elfogadás", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"})
  let count = 0
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route("**/api/ajanlat", async route => {
    expect(route.request().method()).toBe("POST")
    expect(route.request().postDataJSON().details).toEqual([beforeMeter])
    count++
    if (count === 1) return route.fulfill({status:503, json:{accepted:false}})
    if (count === 2) return route.fulfill({status:200, json:{accepted:false}})
    await gate
    await route.fulfill({status:200, json:{accepted:true}})
  })
  await page.goto("/")
  await page.locator('#nyito a[href="#tervezes"]').click()
  const form = page.locator("#tervezes form")
  const next = form.getByRole("button",{name:"Tovább"})
  await form.getByRole("button",{name:"Vízbekötés"}).click()
  await form.getByRole("radio").first().check()
  await next.click()
  await form.getByLabel(beforeMeter).check()
  await next.click()
  await form.getByLabel("Település").fill("Tesztváros")
  await next.click()
  const submit = form.locator('[type="submit"]')
  await submit.click()
  await expect(form.locator(".error")).toHaveCount(3)
  await expect(form.getByLabel("Név")).toBeFocused()
  await form.getByLabel("Név").fill("Teszt Elek")
  await form.getByLabel("E-mail-cím").fill("hibas@")
  await form.getByLabel("Telefonszám").fill("abc")
  await submit.click()
  await expect(form.getByLabel("E-mail-cím")).toBeFocused()
  await form.getByLabel("E-mail-cím").fill("test@example.invalid")
  await submit.click()
  await expect(form.getByLabel("Telefonszám")).toBeFocused()
  await form.getByLabel("Telefonszám").fill("+36 00 000 0000")
  for (let i=0; i<2; i++) {
    await submit.click()
    await expect(form.getByRole("alert")).toContainText("A válaszai megmaradtak")
    await expect(form.getByLabel("Név")).toHaveValue("Teszt Elek")
  }
  await submit.click()
  await expect(submit).toHaveText("Küldés folyamatban…")
  await expect(submit).toBeDisabled()
  await form.evaluate(el => (el as HTMLFormElement).requestSubmit())
  release()
  await expect(page.locator("#tervezes [role=status]")).toContainText("Megkaptuk az ajánlatkérését.")
  expect(count).toBe(3)
  await expect(page).toHaveURL(/\/#tervezes$/)
})

test("A településkártyák és a gyorslinkek megtartják az útvonalakat", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto("/")
  await page.locator("#kiszallas").scrollIntoViewIfNeeded()
  await expect(page.locator("#kiszallas")).toBeInViewport()
  await expect(page.locator(".lead-services a")).toHaveCount(3)
  for (const town of ["Budapest", "Budaörs", "Érd", "Törökbálint", "Diósd"]) {
    await page.locator("#kiszallas").getByRole("button", {name:new RegExp("^"+town)}).click()
    await expect(page.locator("#quote-town")).toHaveValue(town)
    await expect(page).toHaveURL(/\/#ajanlat$/)
  }
})

test("Az API visszautasítja az idegen ágat, a hamis mezőt és a hiányos adatokat", async ({request}) => {
  const data = {...blank, project:projects[0], scope:scopes(projects[0])[0], name:"Teszt", town:"Érd",
    email:"test@example.invalid", phone:"+36 00 000 0000"}
  for (const patch of [{details:["Kerti csap"]}, {details:[unknownDetail,"WC"]}, {scope:uncertain, details:["WC"]},
    {project:"constructor"}, {note:"x".repeat(1001)}, {district:"2. kerület"}, {timing:"x"}, {email:"x@"},
    {phone:"123"}, {name:""}, {town:""}, {to:"other@example.invalid"}]) {
    const response = await request.post("/api/ajanlat",{data:{...data,...patch}})
    expect(response.status()).toBe(400)
    expect(await response.json()).toEqual({accepted:false})
  }
  if (process.env.PLAYWRIGHT_BUILD) {
    const response = await request.post("/api/ajanlat",{data})
    expect(response.status()).toBe(503)
    expect(await response.json()).toEqual({accepted:false})
  }
})
