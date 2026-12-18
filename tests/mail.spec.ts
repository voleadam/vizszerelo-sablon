import { expect, test } from "@playwright/test"
import { sendQuickQuote, sendQuote } from "../app/api/ajanlat/mail"
import { beforeMeter, scopes } from "../app/project-options"
import { blank, parseRequest } from "../app/project-request"

test("E-mail – ellenőrzött címzés, egyeztetési jelzés és duplázás elleni kulcs", async () => {
  const config = { ...process.env, QUOTE_MAIL_MODE:"live", RESEND_API_KEY:"fake-key",
    QUOTE_FROM:"sender@example.invalid", QUOTE_TO:"office@example.invalid" }
  const data = {...blank, project:"Vízbekötés", scope:scopes("Vízbekötés")[0], details:[beforeMeter],
    note:"Próba", town:"Budapest", district:"3. kerület", timing:"Később", name:"Teszt Elek",
    email:"test@example.invalid", phone:"+36 00 000 0000"}
  const keys = new Set<string>()
  const letters: string[] = []
  const mock: typeof fetch = async (_, options) => {
    const key = new Headers(options?.headers).get("Idempotency-Key")!
    if (!keys.has(key)) letters.push(String(options?.body))
    keys.add(key)
    return Response.json({id:"mock-accepted"})
  }
  expect(await sendQuote(data, {...config, RESEND_API_KEY:""}, mock)).toBe(false)
  expect(keys.size).toBe(0)
  const retry = parseRequest({...data, name:" Teszt Elek "})!
  expect(await Promise.all([sendQuote(data, config, mock), sendQuote(retry, config, mock)])).toEqual([true,true])
  expect(letters).toHaveLength(1)
  expect([...keys][0]).toMatch(/^[a-f0-9]{64}$/)
  const letter = JSON.parse(letters[0])
  expect(letter).toMatchObject({from:config.QUOTE_FROM, to:[config.QUOTE_TO], reply_to:data.email,
    subject:"Új ajánlatkérés – Vízbekötés"})
  for (const item of [...Object.values(data).flat(),"Egyeztetést igényel"]) expect(letter.text).toContain(item)
  await sendQuote({...data, note:"Másik kérés"}, config, mock)
  expect(keys.size).toBe(2)
  for(const response of [Response.json({}), Response.json({id:"rejected"},{status:403}), new Response("html")]) {
    expect(await sendQuote(data, config, async () => response)).toBe(false)
  }
  expect(await sendQuote(data, config, async () => {throw new Error()})).toBe(false)
})

test("A gyors hibabejelentés csak elfogadott levelet igazol vissza", async () => {
  const config = {...process.env, QUOTE_MAIL_MODE:"live", RESEND_API_KEY:"fake", QUOTE_FROM:"sender@example.invalid", QUOTE_TO:"office@example.invalid"}
  const data = {name:"Teszt Elek", phone:"+36301234567", town:"Érd", message:"Folyik a csap"}
  let body = ""
  const mock: typeof fetch = async (_, options) => { body = String(options?.body); return Response.json({id:"accepted"}) }
  expect(await sendQuickQuote(data, config, mock)).toBe(true)
  for (const value of Object.values(data)) expect(JSON.parse(body).text).toContain(value)
  expect(await sendQuickQuote(data, config, async () => Response.json({}))).toBe(false)
  expect(await sendQuickQuote(data, {...config, QUOTE_MAIL_MODE:"off"}, mock)).toBe(false)
})

test("A gyors hibabejelentés szerveroldalon ellenőrzi a négy mezőt", async ({request}) => {
  const data = {name:"Teszt Elek", phone:"+36301234567", town:"Érd", message:"Folyik a csap"}
  const endpoint = "/api/gyors-ajanlat"
  expect((await request.post(endpoint, {data:{...data, phone:"hibás"}})).status()).toBe(400)
  expect((await request.post(endpoint, {data:{...data, extra:"adat"}})).status()).toBe(400)
  expect((await request.post(endpoint, {data})).status()).toBe(503)
})
