<script setup>
import { computed, onBeforeUnmount, shallowRef, ref } from "vue"
import { LMap, LTileLayer } from "vueleaflet"
import { Canvas } from "leaflet"
import { usePreferences } from "../preferences"
import { tileLayerConfigs } from "../background-layer"
import { DEMO_CENTER, DEMO_BOUNDS } from "../demo-layers"
import MapTools from "../components/MapTools.vue"
import PluginToolbox from "../components/PluginToolbox.vue"
import UiIcon from "../components/UiIcon.vue"
import { onBeforeRouteLeave } from "vue-router"

const { text, theme } = usePreferences()
const map = shallowRef(null)
const data = shallowRef(null)
const tab = ref("plugins")
const toolsOpen = ref(true)
const selectedLayerKey = ref("adaptive")
const coordinate = ref("37.7760°, -122.4240°")
const zoom = ref(13)
const mapTools = ref(null)
onBeforeRouteLeave(() => mapTools.value?.destroy())
const mapOptions = { center: DEMO_CENTER, zoom: 13, renderer: new Canvas() }
const selectedLayer = computed(() =>
  selectedLayerKey.value === "adaptive"
    ? {
        key: `carto-${theme.value}`,
        urlTemplate: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        options: {
          className: "adaptive-basemap",
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        },
      }
    : tileLayerConfigs.find((layer) => layer.key === selectedLayerKey.value),
)
const selectedTiles = computed(() => selectedLayer.value.layers || [selectedLayer.value])
function updateCoordinate(event) {
  coordinate.value = `${event.latlng.lat.toFixed(4)}°, ${event.latlng.lng.toFixed(4)}°`
}
function updateZoom() {
  zoom.value = map.value?.getZoom() || 13
}
function handleReady(value) {
  map.value = value
  value.on("pointermove", updateCoordinate)
  value.on("zoomend", updateZoom)
}
function resetView() {
  map.value?.fitBounds(DEMO_BOUNDS, { padding: [30, 30] })
}
onBeforeUnmount(() => {
  map.value?.off("pointermove", updateCoordinate)
  map.value?.off("zoomend", updateZoom)
})
const basemapNames = {
  gaodesat: ["Gaode satellite", "高德影像"],
  gaode: ["Gaode streets", "高德标准"],
  esrisat: ["Esri satellite", "Esri 影像"],
  esriStreet: ["Esri streets", "Esri 街道"],
  esriTopo: ["Esri topography", "Esri 地形"],
  esriLightGray: ["Esri light gray", "Esri 浅灰"],
  esriDarkGray: ["Esri dark gray", "Esri 深灰"],
  esriTerrain: ["Esri terrain", "Esri 地貌"],
  esriShadedRelief: ["Esri relief", "Esri 阴影"],
  esriNatGeo: ["Esri National Geographic", "Esri 国家地理"],
  geoqBound: ["GeoQ boundaries", "GeoQ 行政边界"],
  geoqWater: ["GeoQ water", "GeoQ 水系"],
  osmDe: ["OpenStreetMap Germany", "OpenStreetMap 德国"],
  cyclosm: ["CyclOSM", "CyclOSM"],
}
</script>

<template>
  <main class="demo-page" :class="{ 'tools-collapsed': !toolsOpen }">
    <div class="demo-topbar">
      <div>
        <RouterLink to="/">{{ text("Overview", "概览") }}</RouterLink><span>/</span
        ><strong>{{ text("Playground", "在线体验") }}</strong
        ><span class="demo-live"><span class="status-dot"></span>{{ text("LIVE", "实时") }}</span>
      </div>
      <p>
        {{ text("A real map. All the tools. Yours to explore.", "真实地图，完整工具，自由探索。") }}
      </p>
      <button
        class="demo-toolbox-toggle"
        :aria-label="
          toolsOpen ? text('Hide toolbox', '收起工具箱') : text('Show toolbox', '展开工具箱')
        "
        :aria-expanded="toolsOpen"
        aria-controls="demo-toolbox"
        @click="toolsOpen = !toolsOpen"
      >
        <UiIcon name="layers" :size="16" />
        {{ toolsOpen ? text("Hide tools", "收起工具") : text("Show tools", "展开工具") }}
      </button>
      <a href="https://github.com/brandonxiang/wgis-kit" target="_blank" rel="noopener noreferrer"
        >{{ text("View source", "查看源码") }}<UiIcon name="external" :size="13"
      /></a>
    </div>
    <div class="demo-workspace">
      <section class="demo-map-area" :aria-label="text('Interactive map', '交互地图')">
        <LMap id="map" class="map-root" :options="mapOptions"
          ><LTileLayer
            v-for="(layer, index) in selectedTiles"
            :key="`${selectedLayer.key}-${index}`"
            :url-template="layer.urlTemplate"
            :options="layer.options" /><MapTools
            ref="mapTools"
            map-id="map"
            panel-target-id="tool-panel-host"
            @ready="handleReady"
            @data-change="data = $event"
        /></LMap>
        <div class="map-top-controls">
          <span class="map-location-label"
            ><UiIcon name="pin" :size="15" />San Francisco, CA<span class="map-sample-badge">{{
              text("SAMPLE", "示例")
            }}</span></span
          ><label class="basemap-selector"
            ><UiIcon name="layers" :size="16" /><select
              v-model="selectedLayerKey"
              :aria-label="text('Basemap', '底图')"
            >
              <option value="adaptive">{{ text("Adaptive basemap", "跟随主题") }}</option>
              <option v-for="layer in tileLayerConfigs" :key="layer.key" :value="layer.key">
                {{ basemapNames[layer.key] ? text(...basemapNames[layer.key]) : layer.label }}
              </option>
            </select></label
          >
        </div>
        <button
          class="map-reset icon-button"
          :aria-label="text('Reset map view', '重置地图视图')"
          @click="resetView"
        >
          <UiIcon name="compass" :size="21" />
        </button>
        <div v-if="!map" class="map-loading" role="status">
          <span class="status-dot"></span>{{ text("Preparing your map…", "正在准备地图…") }}
        </div>
        <div class="map-bottom-status">
          <span><UiIcon name="cursor" :size="12" />{{ coordinate }}</span
          ><span>ZOOM {{ zoom }}</span><span>WGS84</span>
        </div>
      </section>
      <aside id="demo-toolbox" class="demo-sidebar">
        <div class="toolbox-tabs" role="tablist" :aria-label="text('Toolbox', '工具箱')">
          <button
            id="plugins-tab"
            role="tab"
            :aria-selected="tab === 'plugins'"
            aria-controls="plugins-panel"
            :class="{ selected: tab === 'plugins' }"
            @click="tab = 'plugins'"
          >
            <UiIcon name="layers" :size="16" />{{ text("Plugin studio", "插件工作室")
            }}<span>3</span></button
          ><button
            id="tools-tab"
            role="tab"
            :aria-selected="tab === 'tools'"
            aria-controls="tools-panel"
            :class="{ selected: tab === 'tools' }"
            @click="tab = 'tools'"
          >
            <UiIcon name="compass" :size="16" />{{ text("GIS tools", "GIS 工具") }}
          </button>
        </div>
        <div
          id="plugins-panel"
          v-show="tab === 'plugins'"
          role="tabpanel"
          aria-labelledby="plugins-tab"
          class="sidebar-scroll"
        >
          <PluginToolbox :map="map" :data="data" />
        </div>
        <div
          id="tools-panel"
          v-show="tab === 'tools'"
          role="tabpanel"
          aria-labelledby="tools-tab"
          class="sidebar-scroll"
        >
          <div id="tool-panel-host"></div>
        </div>
        <div class="sidebar-footer">
          <span class="status-dot"></span>Leaflet 2.0<span>·</span>VueLeaflet 4.0<span
            class="sidebar-local"
            >{{ text("Runs in your browser", "在浏览器中运行") }}</span
          >
        </div>
      </aside>
    </div>
  </main>
</template>
