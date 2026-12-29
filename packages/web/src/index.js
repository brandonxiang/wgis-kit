import { createApp } from "vue"
import "leaflet/dist/leaflet.css"
import "./legacy-tools.css"
import "./style.css"
import App from "./App.vue"
import { router } from "./router"
import { usePreferences } from "./preferences"

usePreferences().apply()
createApp(App).use(router).mount("#app")
