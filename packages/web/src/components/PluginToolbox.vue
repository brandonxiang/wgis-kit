<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from "vue"
import { useRoute } from "vue-router"
import { createDemoLayers, createSampleData, pointCoordinates } from "../demo-layers"
import { usePreferences } from "../preferences"
import UiIcon from "./UiIcon.vue"

const props = defineProps({
  map: { type: Object, default: null },
  data: { type: Object, default: null },
})
const { text } = usePreferences()
const route = useRoute()
const enabled = reactive({ picture: true, vectors: true, highlight: true })
const pictureCount = ref(50)
const highlightMode = ref("permanent")
const density = ref(2500)
const notice = ref(false)
let controller
let noticeTimer
const data = computed(() =>
  props.data?.features?.length ? props.data : createSampleData(density.value),
)
const count = computed(() => pointCoordinates(data.value).length)
watch(
  () => props.map,
  (map) => {
    controller?.destroy()
    if (!map) return
    controller = createDemoLayers(map, {
      data: data.value,
      count: pictureCount.value,
      mode: highlightMode.value,
      visible: { ...enabled },
    })
  },
  { immediate: true },
)
watch(data, (value) => controller?.setData(value))
watch(pictureCount, (value) => controller?.setPictureCount(value))
watch(highlightMode, (value) => controller?.setHighlightMode(value))
watch(
  () => route.query.plugin,
  (plugin) => {
    Object.keys(enabled).forEach((id) => {
      enabled[id] = !plugin || plugin === id
      controller?.setVisible(id, enabled[id])
    })
  },
  { immediate: true },
)
function toggle(id) {
  enabled[id] = !enabled[id]
  controller?.setVisible(id, enabled[id])
}
function pulse() {
  if (!enabled.highlight) toggle("highlight")
  controller?.pulse()
  notice.value = true
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => {
    notice.value = false
  }, 2200)
}
function download() {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data.value, null, 2)], { type: "application/geo+json" }),
  )
  const link = document.createElement("a")
  link.href = url
  link.download = "wgis-sample.geojson"
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
onBeforeUnmount(() => {
  controller?.destroy()
  clearTimeout(noticeTimer)
})
</script>

<template>
  <div class="plugin-toolbox">
    <div class="toolbox-intro">
      <span class="eyebrow">{{ text("YOUR MAP, YOUR LAYERS", "自由组合你的地图图层") }}</span>
      <h2>{{ text("A little more possibility.", "给地图，多一点可能。") }}</h2>
      <p>
        {{
          text(
            "Toggle a plugin. Tweak a setting. See it on the map.",
            "启用插件，调整参数，在地图上即刻看到变化。",
          )
        }}
      </p>
    </div>
    <article class="plugin-control" :class="{ 'is-enabled': enabled.picture }">
      <div class="plugin-control-heading">
        <span class="plugin-control-icon tone-green"><UiIcon name="pin" :size="20" /></span>
        <div>
          <h3>{{ text("Picture markers", "图片标记") }}</h3>
          <code>leafletpicturemarker</code>
        </div>
        <button
          class="switch"
          :class="{ on: enabled.picture }"
          role="switch"
          :aria-checked="enabled.picture"
          :aria-label="text('Toggle picture markers', '切换图片标记')"
          :disabled="!map"
          @click="toggle('picture')"
        >
          <span></span>
        </button>
      </div>
      <p>
        {{ text("Custom image markers, drawn on Canvas.", "在 Canvas 上绘制自定义图片标记。") }}
      </p>
      <div class="plugin-setting">
        <label for="picture-count">{{ text("Marker count", "标记数量") }}</label
        ><select id="picture-count" v-model.number="pictureCount" :disabled="!map">
          <option :value="25">25</option>
          <option :value="50">50</option>
          <option :value="250">250</option>
          <option :value="1000">1,000</option>
        </select>
      </div>
    </article>
    <article class="plugin-control" :class="{ 'is-enabled': enabled.vectors }">
      <div class="plugin-control-heading">
        <span class="plugin-control-icon tone-blue"><UiIcon name="grid" :size="20" /></span>
        <div>
          <h3>{{ text("GeoJSON vector tiles", "GeoJSON 矢量瓦片") }}</h3>
          <code>leaflet-geojson</code>
        </div>
        <button
          class="switch"
          :class="{ on: enabled.vectors }"
          role="switch"
          :aria-checked="enabled.vectors"
          :aria-label="text('Toggle vector tiles', '切换矢量瓦片')"
          :disabled="!map"
          @click="toggle('vectors')"
        >
          <span></span>
        </button>
      </div>
      <p>
        {{
          text("Spatial data, tiled right in your browser.", "直接在浏览器中，为空间数据生成瓦片。")
        }}
      </p>
      <div class="plugin-setting">
        <label for="vector-density">{{ text("Sample points", "示例点数量") }}</label
        ><select
          id="vector-density"
          v-model.number="density"
          :disabled="!map || !!props.data?.features?.length"
        >
          <option :value="2500">2,500</option>
          <option :value="10000">10,000</option>
        </select>
      </div>
    </article>
    <article class="plugin-control" :class="{ 'is-enabled': enabled.highlight }">
      <div class="plugin-control-heading">
        <span class="plugin-control-icon tone-orange"><UiIcon name="sparkle" :size="20" /></span>
        <div>
          <h3>{{ text("Marker highlights", "标记高亮") }}</h3>
          <code>leaflet.marker.highlight</code>
        </div>
        <button
          class="switch"
          :class="{ on: enabled.highlight }"
          role="switch"
          :aria-checked="enabled.highlight"
          :aria-label="text('Toggle marker highlights', '切换标记高亮')"
          :disabled="!map"
          @click="toggle('highlight')"
        >
          <span></span>
        </button>
      </div>
      <p>{{ text("Put the right places in the spotlight.", "用微光，让重要的位置成为焦点。") }}</p>
      <div class="plugin-setting">
        <label for="highlight-mode">{{ text("Highlight mode", "高亮模式") }}</label
        ><select id="highlight-mode" v-model="highlightMode" :disabled="!map">
          <option value="permanent">{{ text("Permanent", "永久") }}</option>
          <option value="temporary">{{ text("On hover", "悬停") }}</option>
          <option value="timed">{{ text("Timed", "定时") }}</option>
        </select>
      </div>
      <button class="plugin-pulse" :disabled="!map" @click="pulse">
        <UiIcon name="sparkle" :size="14" />{{ text("Pulse for 2 seconds", "高亮 2 秒")
        }}<UiIcon name="arrow" :size="14" />
      </button>
    </article>
    <div class="dataset-info">
      <div>
        <span class="status-dot"></span
        ><strong>{{
          props.data?.features?.length
            ? text("Your workspace data", "你的工作区数据")
            : text("Generated sample data", "自动生成的示例数据")
        }}</strong>
      </div>
      <p>
        {{ count.toLocaleString() }}
        {{
          props.data?.features?.length
            ? text("points · imported data", "个点 · 已导入数据")
            : text("points · San Francisco sample", "个点 · 旧金山示例")
        }}
      </p>
      <p>
        {{
          text(
            "Import a GeoJSON in GIS tools to try the plugins with your own data.",
            "在 GIS 工具中导入 GeoJSON，即可用自己的数据体验插件。",
          )
        }}
      </p>
      <button class="text-link" @click="download">
        <UiIcon name="download" :size="14" />{{ text("Download GeoJSON", "下载 GeoJSON") }}
      </button>
    </div>
    <p v-if="notice" class="plugin-notice" role="status">
      {{ text("Highlights are pulsing for 2 seconds.", "标记正在高亮，持续 2 秒。") }}
    </p>
  </div>
</template>
