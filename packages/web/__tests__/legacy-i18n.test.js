import { describe, expect, it, vi } from "vite-plus/test"
import { localizeLegacy, translateLegacyText } from "../src/legacy-i18n"

describe("GIS tool localization", () => {
  it("translates labels and feature counts while retaining numbers and coordinates", () => {
    expect(translateLegacyText("已加载 42 个要素", "en")).toBe("Loaded 42 features")
    expect(translateLegacyText("bbox：暂无图层", "en")).toBe("bbox: No layers yet")
    expect(translateLegacyText("37.7749, -122.4194", "en")).toBe("37.7749, -122.4194")
    expect(translateLegacyText("工具箱", "zh")).toBe("工具箱")
  })

  it("switches language without replacing user input or translating filenames", () => {
    const root = document.createElement("div")
    root.innerHTML =
      '<button aria-label="折叠工具箱">工具箱</button><input value="1200"><span class="file-name-display">坐标转换.geojson</span>'
    const input = root.querySelector("input")
    const localization = localizeLegacy(root)
    try {
      expect(root.querySelector("button").textContent).toBe("Toolbox")
      expect(root.querySelector("button").getAttribute("aria-label")).toBe("Collapse toolbox")
      expect(root.querySelector(".file-name-display").textContent).toBe("坐标转换.geojson")
      localization.setLocale("zh")
      expect(root.querySelector("button").textContent).toBe("工具箱")
      expect(root.querySelector("input")).toBe(input)
      expect(input.value).toBe("1200")
    } finally {
      localization.disconnect()
    }
  })

  it("localizes new async status messages and can switch them back to Chinese", async () => {
    const root = document.createElement("div")
    const localization = localizeLegacy(root)
    try {
      root.textContent = "已导入 12 个要素"
      await vi.waitFor(() => expect(root.textContent).toBe("Imported 12 features"))
      localization.setLocale("zh")
      expect(root.textContent).toBe("已导入 12 个要素")
    } finally {
      localization.disconnect()
    }
  })
})
