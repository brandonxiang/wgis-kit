<script setup>
defineProps({ name: { type: String, default: "arrow" }, size: { type: Number, default: 20 } })
const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  external: "M14 4h6v6m0-6L10 14M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon: "M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z",
  layers: "m12 3 10 5-10 5L2 8l10-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  terminal: "m4 6 6 6-6 6m9 0h7",
  check: "m5 12 4 4L19 6",
  copy: "M8 8h12v12H8V8ZM16 8V4H4v12h4",
  github:
    "M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-1.6-.5-2 3.3-.4 6.5-1.6 6.5-7a5.5 5.5 0 0 0-1.5-3.8c.2-.9.2-2-.2-3.2 0 0-1.2-.4-3.9 1.5a13 13 0 0 0-7 0C5.2 1.6 4 2 4 2c-.4 1.2-.4 2.3-.2 3.2A5.5 5.5 0 0 0 2.3 9c0 5.4 3.2 6.6 6.5 7-.6.4-.8 1-.8 2v4",
  compass: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-6-3-2 4-4 2 2-4 4-2Z",
  grid: "M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z",
  sparkle: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z",
  reset: "M3 10a9 9 0 1 1 2 8M3 4v6h6",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  cursor: "m4 3 16 9-8 2-3 7L4 3Z",
  close: "m5 5 14 14M19 5 5 19",
}
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name] || paths.arrow" />
  </svg>
</template>
