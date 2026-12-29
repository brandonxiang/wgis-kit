<script setup>
import { inject, onBeforeUnmount, onMounted, toRaw, watch } from "vue"
import { MAP_PROVIDE, getMapInjectKey } from "vueleaflet"
import { createDrawTool } from "../draw-tool"
import { createToolPanel } from "./tool-panel"
import { usePreferences } from "../preferences"
import { localizeLegacy } from "../legacy-i18n"

const props = defineProps({
  mapId: {
    type: String,
    required: true,
  },
  panelTargetId: {
    type: String,
    default: "",
  },
})
const emit = defineEmits(["panel-collapse-change", "ready", "data-change"])
const { locale } = usePreferences()

const mapProvider = inject(MAP_PROVIDE)
let drawTool
let toolPanel
let stopped = false
let frame
let resolvePending
const localizers = []
watch(locale, (value) => localizers.forEach((localizer) => localizer.setLocale(value)))

const waitForMap = () =>
  new Promise((resolve) => {
    resolvePending = resolve
    const key = getMapInjectKey(props.mapId)
    const resolveWhenReady = () => {
      if (stopped) {
        resolve(null)
        return
      }

      const map = toRaw(mapProvider?.getMap(key))
      if (map) {
        resolve(map)
        return
      }

      frame = requestAnimationFrame(resolveWhenReady)
    }

    resolveWhenReady()
  })

onMounted(async () => {
  const map = await waitForMap()
  if (!map || stopped) return
  emit("ready", map)
  const mapContainer = document.getElementById(props.mapId)

  drawTool = createDrawTool(map)
  drawTool.container.style.position = "absolute"
  drawTool.container.style.left = "16px"
  drawTool.container.style.bottom = "24px"
  mapContainer?.appendChild(drawTool.container)

  const panelParent = props.panelTargetId ? document.getElementById(props.panelTargetId) : null
  const invalidateMapSize = () => {
    requestAnimationFrame(() => map.invalidateSize())
    setTimeout(() => map.invalidateSize(), 220)
  }

  toolPanel = createToolPanel(map, {
    drawTool,
    parent: panelParent,
    onDataChange: (data) => {
      if (!stopped) emit("data-change", data)
    },
    onCollapseChange(isCollapsed) {
      emit("panel-collapse-change", isCollapsed)
      invalidateMapSize()
    },
  })
  localizers.push(
    localizeLegacy(toolPanel, locale.value),
    localizeLegacy(drawTool.container, locale.value),
  )
  requestAnimationFrame(() => map.invalidateSize())
})

function destroy() {
  stopped = true
  cancelAnimationFrame(frame)
  resolvePending?.(null)
  localizers.forEach((localizer) => localizer.disconnect())
  drawTool?.destroy?.()
  toolPanel?.remove?.()
}
defineExpose({ destroy })
onBeforeUnmount(destroy)
</script>

<template></template>
