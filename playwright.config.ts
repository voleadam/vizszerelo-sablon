import {defineConfig} from "@playwright/test"

const port = Number(process.env.PLAYWRIGHT_PORT || 3030)
const baseURL = `http://127.0.0.1:${port}`
export default defineConfig({
  testDir: "./tests",
  timeout: 45000,
  use: {baseURL, locale:"hu-HU", trace:"retain-on-failure"},
  projects: [
    {name:"desktop", use:{viewport:{width:1440,height:960}}},
    {name:"mobile", use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}},
  ],
  webServer: {
    command:`npm run dev -- --hostname 127.0.0.1 --port ${port}`,
    url:baseURL,
    reuseExistingServer:true,
    timeout:90000,
  }
})
