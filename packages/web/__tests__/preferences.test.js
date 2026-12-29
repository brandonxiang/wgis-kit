import { describe, expect, it } from "vite-plus/test"
import { createPreferences } from "../src/preferences"

describe("Site preferences", () => {
  it("defaults to English and dark mode for a new visitor", () => {
    const prefs = createPreferences()
    expect(prefs.locale.value).toBe("en")
    expect(prefs.theme.value).toBe("dark")
    expect(prefs.text("Explore", "探索")).toBe("Explore")
  })

  it("persists language and theme and restores them on a later visit", () => {
    const values = new Map()
    const storage = {
      getItem: (key) => values.get(key),
      setItem: (key, value) => values.set(key, value),
    }
    const prefs = createPreferences(storage)
    prefs.setLocale("zh")
    prefs.toggleTheme()
    const restored = createPreferences(storage)
    restored.apply()

    expect(restored.text("Explore", "探索")).toBe("探索")
    expect(restored.theme.value).toBe("light")
    expect(document.documentElement.lang).toBe("zh-CN")
    expect(document.documentElement.dataset.theme).toBe("light")
  })

  it("continues to work when browser storage is blocked", () => {
    const prefs = createPreferences({
      getItem() {
        throw new Error("Blocked")
      },
      setItem() {
        throw new Error("Blocked")
      },
    })
    expect(() => {
      prefs.setLocale("zh")
      prefs.toggleTheme()
    }).not.toThrow()
    expect(prefs.locale.value).toBe("zh")
    expect(prefs.theme.value).toBe("light")
  })
})
