import { vi } from "vite-plus/test"

// jsdom does not implement layout observers or media queries.
if (!globalThis.ResizeObserver) {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
}

if (!globalThis.matchMedia) {
  vi.stubGlobal("matchMedia", (media) => ({
    media,
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }))
}
