import { createRouter, createWebHashHistory } from "vue-router"
import HomeView from "./views/HomeView.vue"

export const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/demo", name: "demo", component: () => import("./views/DemoView.vue") },
  { path: "/:pathMatch(.*)*", redirect: "/" },
]

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 90, behavior: "smooth" }
    if (to.path !== from.path) return { top: 0 }
  },
})
