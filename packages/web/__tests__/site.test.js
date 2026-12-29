import { createApp, h, nextTick } from "vue"
import { createMemoryHistory, createRouter } from "vue-router"
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test"
import App from "../src/App.vue"
import { routes } from "../src/router"
import { usePreferences } from "../src/preferences"

vi.mock("../src/views/DemoView.vue", () => ({
  default: { render: () => h("main", { class: "demo-test" }, "Interactive demo") },
}))

let app
let host
let router
beforeEach(async () => {
  const preferences = usePreferences()
  preferences.setLocale("en")
  if (preferences.theme.value !== "dark") preferences.toggleTheme()
  preferences.apply()
  router = createRouter({ history: createMemoryHistory(), routes })
  await router.push("/")
  await router.isReady()
  host = document.createElement("div")
  document.body.appendChild(host)
  app = createApp(App).use(router)
  app.mount(host)
})
afterEach(() => {
  app.unmount()
  host.remove()
})

describe("Website navigation and controls", () => {
  it("shows an English introduction with package links and dark mode by default", () => {
    expect(host.querySelector("h1").textContent).toContain("Your map.")
    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(host.querySelectorAll(".package-card")).toHaveLength(3)
    expect(host.querySelector(".hero-actions a").getAttribute("href")).toBe("/demo")
  })

  it("switches the complete home page and navigation to Chinese and light mode", async () => {
    host.querySelector(".language-button").click()
    host.querySelector(".theme-toggle").click()
    await nextTick()

    expect(document.documentElement.lang).toBe("zh-CN")
    expect(document.documentElement.dataset.theme).toBe("light")
    expect(host.querySelector("h1").textContent).toContain("你的地图")
    expect(host.querySelector(".main-nav").textContent).toContain("在线体验")
    expect(host.querySelector(".package-card").textContent).toContain("在线体验")
  })

  it("opens a selected package in the demo route and supports back navigation", async () => {
    host.querySelector(".package-card a.text-link").click()
    await vi.waitFor(() => expect(router.currentRoute.value.name).toBe("demo"))
    expect(router.currentRoute.value.query.plugin).toBe("picture")
    expect(host.querySelector(".demo-test")).not.toBeNull()

    router.back()
    await vi.waitFor(() => expect(host.querySelector(".hero")).not.toBeNull())
    expect(router.currentRoute.value.name).toBe("home")
  })
})
