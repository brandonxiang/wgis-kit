<script setup>
import { useRoute } from "vue-router"
import { usePreferences } from "../preferences"
import UiIcon from "./UiIcon.vue"

const route = useRoute()
const { locale, theme, text, setLocale, toggleTheme } = usePreferences()
</script>

<template>
  <header class="site-header" :class="{ 'demo-header': route.name === 'demo' }">
    <div class="header-inner">
      <RouterLink to="/" class="brand" aria-label="wgis-kit home">
        <span class="brand-symbol"><UiIcon name="layers" :size="22" /></span>
        <span>wgis<span class="brand-muted">kit</span><span class="brand-dot">.</span></span>
      </RouterLink>
      <nav class="main-nav" :aria-label="text('Main navigation', '主导航')">
        <RouterLink to="/" :class="{ active: route.name === 'home' }">{{
          text("Overview", "概览")
        }}</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#packages' }" class="packages-nav">{{
          text("Packages", "工具包")
        }}</RouterLink>
        <RouterLink to="/demo" :class="{ active: route.name === 'demo' }"
          >{{ text("Playground", "在线体验") }}<span class="nav-live-dot"></span
        ></RouterLink>
      </nav>
      <div class="header-actions">
        <button
          class="language-button"
          :aria-label="locale === 'en' ? '切换到中文' : 'Switch to English'"
          @click="setLocale(locale === 'en' ? 'zh' : 'en')"
        >
          <UiIcon name="globe" :size="16" /><span>{{ locale === "en" ? "EN" : "中文" }}</span>
        </button>
        <button
          class="icon-button theme-toggle"
          :aria-label="
            theme === 'dark'
              ? text('Switch to light mode', '切换浅色模式')
              : text('Switch to dark mode', '切换暗黑模式')
          "
          @click="toggleTheme"
        >
          <UiIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="18" />
        </button>
        <span class="header-divider"></span>
        <a
          class="icon-button github-link"
          href="https://github.com/brandonxiang/wgis-kit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          ><UiIcon name="github" :size="20"
        /></a>
        <RouterLink to="/demo" class="button button-small header-cta"
          >{{ text("Launch demo", "进入 Demo") }}<UiIcon name="arrow" :size="15"
        /></RouterLink>
      </div>
    </div>
  </header>
</template>
