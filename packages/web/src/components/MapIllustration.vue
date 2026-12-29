<script setup>
import { usePreferences } from "../preferences"
import UiIcon from "./UiIcon.vue"

defineProps({ small: Boolean })
const { text } = usePreferences()
const blocks = Array.from({ length: 84 }, (_, index) => ({
  x: 38 + (index % 12) * 47,
  y: 30 + Math.floor(index / 12) * 52,
  width: 27 + (index % 3) * 3,
  height: 28 + (index % 2) * 5,
  opacity: 0.35 + (index % 4) * 0.12,
}))
const pins = [
  [181, 172],
  [314, 93],
  [415, 244],
  [276, 311],
  [492, 157],
  [132, 295],
]
</script>

<template>
  <div class="map-illustration" :class="{ 'map-small': small }" aria-hidden="true">
    <svg class="city-map" viewBox="0 0 640 460" fill="none">
      <defs>
        <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" stroke="currentColor" stroke-opacity=".11" stroke-width=".6" />
        </pattern>
        <linearGradient id="river" x1="400" y1="0" x2="640" y2="460">
          <stop stop-color="#174f55" stop-opacity=".35" />
          <stop offset="1" stop-color="#122b39" stop-opacity=".1" />
        </linearGradient>
      </defs>
      <rect width="640" height="460" fill="url(#map-grid)" />
      <path
        d="M472-20c-44 72 31 124-8 194s-4 109 39 143 77 63 71 165h100V-20Z"
        fill="url(#river)"
      />
      <g transform="rotate(-22 290 220) skewX(5)">
        <rect
          v-for="(block, index) in blocks"
          :key="index"
          v-bind="block"
          rx="2"
          class="map-building"
        />
        <path d="M0 106h610M0 262h610M225-50v550M458-50v550" class="map-road" stroke-width="3" />
        <path
          d="M0 158h610M0 210h610M0 314h610M84-50v550M131-50v550M178-50v550M272-50v550M319-50v550M366-50v550M413-50v550"
          class="map-road"
          stroke-width="1"
        />
        <path
          d="M225 106h141v156H225Z"
          fill="#b4ef73"
          fill-opacity=".08"
          stroke="#b4ef73"
          stroke-opacity=".5"
          stroke-dasharray="4 4"
        />
        <path
          d="M84 314h94V210h94V106h141"
          stroke="#b4ef73"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          d="M84 314h94V210h94V106h141"
          stroke="#dfffaa"
          stroke-width="1"
          stroke-linejoin="round"
        />
      </g>
      <g v-for="([x, y], index) in pins" :key="index" :transform="`translate(${x} ${y})`">
        <circle r="15" fill="#b4ef73" fill-opacity=".08" />
        <circle r="9" fill="#b4ef73" fill-opacity=".13" />
        <circle r="3.5" fill="#c7f897" stroke="#18302a" stroke-width="2" />
      </g>
      <circle cx="314" cy="93" r="23" stroke="#b4ef73" stroke-opacity=".3" stroke-dasharray="2 4" />
      <text
        x="470"
        y="369"
        fill="currentColor"
        opacity=".4"
        font-size="10"
        letter-spacing="3"
        transform="rotate(-50 470 369)"
      >
        SAN FRANCISCO BAY
      </text>
    </svg>
    <div v-if="!small" class="map-preview-top">
      <span class="map-coordinate">37.7749° N &nbsp; 122.4194° W</span
      ><span class="preview-live"><span></span>{{ text("LIVE PREVIEW", "实时预览") }}</span>
    </div>
    <div v-if="!small" class="preview-place">
      <span class="preview-place-icon"><UiIcon name="pin" :size="17" /></span>
      <div>
        <strong>San Francisco</strong
        ><small>{{
          text("A little data. A lot of possibility.", "让每一份数据，呈现更多可能。")
        }}</small>
      </div>
    </div>
    <div v-if="!small" class="preview-legend">
      <span class="legend-point"></span>{{ text("Picture markers", "图片标记")
      }}<span class="legend-line"></span>{{ text("Vector tiles", "矢量瓦片") }}
    </div>
  </div>
</template>
