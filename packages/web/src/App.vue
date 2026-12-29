<script setup>
import { onBeforeUnmount, ref, watchEffect } from "vue"
import { useRoute, useRouter } from "vue-router"
import SiteHeader from "./components/SiteHeader.vue"
import { usePreferences } from "./preferences"

const route = useRoute()
const router = useRouter()
const { text } = usePreferences()
const loading = ref(!route.name)
const loadError = ref(false)
const stopLoadingHooks = [
  router.beforeEach(() => {
    loading.value = true
    loadError.value = false
  }),
  router.afterEach(() => {
    loading.value = false
  }),
  router.onError(() => {
    loading.value = false
    loadError.value = true
  }),
]
onBeforeUnmount(() => stopLoadingHooks.forEach((stop) => stop()))
function reloadPage() {
  window.location.reload()
}
function skipToContent() {
  document.getElementById("main-content")?.focus()
}
watchEffect(() => {
  document.title =
    route.name === "demo"
      ? text("Playground — wgis-kit", "在线体验 — wgis-kit")
      : text("wgis-kit — Your map. More possibilities.", "wgis-kit — 你的地图，更多可能。")
})
</script>

<template>
  <a class="skip-link" href="#main-content" @click.prevent="skipToContent">{{
    text("Skip to content", "跳转到内容")
  }}</a>
  <SiteHeader />
  <div v-if="loading" class="route-loading" role="status">
    <span class="status-dot"></span>{{ text("Opening your workspace…", "正在打开工作区…") }}
  </div>
  <div v-if="loadError" class="route-load-error" role="alert">
    <p>
      {{ text("This page could not be loaded. Please try again.", "页面暂时无法加载，请重试。") }}
    </p>
    <button class="button" @click="reloadPage">{{ text("Reload page", "重新加载") }}</button>
  </div>
  <div id="main-content" tabindex="-1"><RouterView /></div>
</template>
