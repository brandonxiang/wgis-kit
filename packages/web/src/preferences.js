import { ref } from "vue"

export function createPreferences(storage) {
  const read = (key, fallback) => {
    try {
      return storage?.getItem(`wgis:${key}`) || fallback
    } catch {
      return fallback
    }
  }
  const locale = ref(read("locale", "en") === "zh" ? "zh" : "en")
  const theme = ref(read("theme", "dark") === "light" ? "light" : "dark")
  const persist = (key, value) => {
    try {
      storage?.setItem(`wgis:${key}`, value)
    } catch {
      /* Storage may be disabled. */
    }
  }
  const apply = () => {
    if (typeof document === "undefined") return
    document.documentElement.lang = locale.value === "zh" ? "zh-CN" : "en"
    document.documentElement.dataset.theme = theme.value
    document.documentElement.style.colorScheme = theme.value
  }
  return {
    locale,
    theme,
    apply,
    text: (en, zh) => (locale.value === "zh" ? zh : en),
    setLocale(value) {
      locale.value = value === "zh" ? "zh" : "en"
      persist("locale", locale.value)
      apply()
    },
    toggleTheme() {
      theme.value = theme.value === "dark" ? "light" : "dark"
      persist("theme", theme.value)
      apply()
    },
  }
}

let storage
try {
  storage = globalThis.localStorage
} catch {
  /* Use defaults without storage. */
}
const preferences = createPreferences(storage)
export const usePreferences = () => preferences
