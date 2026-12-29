<script setup>
import { onBeforeUnmount, ref } from "vue"
import { usePreferences } from "../preferences"
import UiIcon from "../components/UiIcon.vue"
import MapIllustration from "../components/MapIllustration.vue"

const { text } = usePreferences()
const copied = ref(false)
const command = "git clone https://github.com/brandonxiang/wgis-kit.git"
let copyTimer
onBeforeUnmount(() => clearTimeout(copyTimer))
async function copyCommand() {
  try {
    await navigator.clipboard.writeText(command)
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}
const packages = [
  {
    id: "picture",
    icon: "pin",
    number: "01",
    title: ["Every point, a picture.", "让每个点，都有自己的模样。"],
    name: "leafletpicturemarker",
    description: [
      "Bring images to your map with fast Canvas rendering. A single marker or a thousand, make every point your own.",
      "使用 Canvas 高效绘制图片标记。从单个点到上千个点，让地图呈现你的风格。",
    ],
    tag: ["Canvas rendering", "Canvas 渲染"],
    tone: "green",
  },
  {
    id: "vectors",
    icon: "grid",
    number: "02",
    title: ["Big data. Small tiles.", "海量数据，轻装上图。"],
    name: "leaflet-geojson",
    description: [
      "Turn GeoJSON into on-demand vector tiles. Explore points, lines, and polygons without leaving the browser.",
      "将 GeoJSON 转换为按需加载的矢量瓦片，在浏览器中轻松探索点、线、面数据。",
    ],
    tag: ["GeoJSON + geojson-vt", "GeoJSON + geojson-vt"],
    tone: "blue",
  },
  {
    id: "highlight",
    icon: "sparkle",
    number: "03",
    title: ["Make the right things glow.", "让重要的位置，被看见。"],
    name: "leaflet.marker.highlight",
    description: [
      "Guide attention with temporary, permanent, and timed highlights. A little glow makes a big difference.",
      "临时、永久与定时高亮，将视线引向关键标记。用一点微光，点亮地图重点。",
    ],
    tag: ["Animated highlights", "动态高亮"],
    tone: "orange",
  },
]
</script>

<template>
  <main class="home-page">
    <section class="hero page-width">
      <div class="hero-copy">
        <div class="eyebrow">
          <span class="status-dot"></span
          >{{
            text("A SMALL TOOLKIT. A WORLD OF POSSIBILITIES.", "轻巧的工具集，广阔的地图世界。")
          }}
        </div>
        <h1>
          {{ text("Your map.", "你的地图，") }}<br />{{ text("More ", "更多")
          }}<span class="accent-text">{{ text("possibilities.", "可能。") }}</span>
        </h1>
        <p class="hero-description">
          {{
            text(
              "The open-source toolkit for your next map idea. Transform coordinates, explore spatial data, and bring your maps to life.",
              "为你的下一个地图创意而生。开源、轻巧的 WebGIS 工具集，串联坐标转换、空间数据与地图可视化。",
            )
          }}
        </p>
        <div class="hero-actions">
          <RouterLink class="button" to="/demo"
            >{{ text("Explore the playground", "探索在线体验")
            }}<UiIcon name="arrow" :size="18" /></RouterLink
          ><a
            class="button button-ghost"
            href="https://github.com/brandonxiang/wgis-kit"
            target="_blank"
            rel="noopener noreferrer"
            ><UiIcon name="github" :size="18" />{{ text("View on GitHub", "在 GitHub 查看") }}</a
          >
        </div>
        <div class="hero-benefits">
          <span
            ><UiIcon name="check" :size="14" />{{
              text("Open source. Always.", "开源，自由使用。")
            }}</span
          ><span
            ><UiIcon name="check" :size="14" />{{ text("Leaflet 2 ready", "支持 Leaflet 2") }}</span
          ><span
            ><UiIcon name="check" :size="14" />{{
              text("Built to work together", "模块协同，开箱即用")
            }}</span
          >
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-map-window">
          <div class="window-bar">
            <div class="window-dots"><i></i><i></i><i></i></div>
            <span>wgis-kit / explorer</span><UiIcon name="compass" :size="14" />
          </div>
          <MapIllustration /><RouterLink
            class="map-preview-link"
            to="/demo"
            :aria-label="text('Open the interactive playground', '打开交互地图')"
            ><UiIcon name="external" :size="17"
          /></RouterLink>
        </div>
        <div class="hero-code">
          <span class="code-line-number">01</span
          ><code
            ><span class="syntax-purple">import</span> { geojsonVt }
            <span class="syntax-purple">from</span> <span class="syntax-green"
              >'leaflet-geojson'</span
            ></code
          ><span class="code-line-number">02</span
          ><code
            ><span class="syntax-blue">geojsonVt</span>(data, options).<span class="syntax-blue"
              >addTo</span
            >(map)</code
          >
          <div class="code-caption">
            <span class="status-dot"></span
            >{{ text("Less setup. More creating.", "少一点配置，多一点创造。") }}
          </div>
        </div>
      </div>
    </section>

    <section class="foundations page-width" :aria-label="text('Built with', '技术基础')">
      <p>{{ text("GREAT TOOLS, BETTER TOGETHER", "好工具，相得益彰") }}</p>
      <div>
        <span
          ><UiIcon name="layers" :size="23" />Leaflet<span class="foundation-version"
            >2.0</span
          ></span
        ><span class="vue-wordmark">◈ <b>Vue</b></span
        ><span><UiIcon name="code" :size="23" />GeoJSON</span
        ><span class="vite-wordmark">ϟ Vite<span class="accent-text">+</span></span
        ><span class="mono-foundation">JavaScript<span class="accent-text">.</span></span>
      </div>
    </section>

    <section id="features" class="features-section page-width">
      <div class="section-heading">
        <div>
          <p class="eyebrow">{{ text("FROM COORDINATES TO CANVAS", "从坐标，到画布") }}</p>
          <h2>
            {{ text("Everything your map needs.", "地图需要的，这里都有。") }}<br /><span
              class="muted-text"
              >{{ text("Nothing in your way.", "让创意，自由落地。") }}</span
            >
          </h2>
        </div>
        <p>
          {{
            text(
              "Practical building blocks for real-world spatial work. Use what you need. Make it your own.",
              "为真实的空间数据工作，准备实用的基础能力。按需组合，构建属于你的地图。",
            )
          }}
        </p>
      </div>
      <div class="features-grid">
        <article>
          <span class="feature-icon"><UiIcon name="compass" :size="24" /></span>
          <h3>{{ text("Get your coordinates right.", "让坐标，各就其位。") }}</h3>
          <p>
            {{
              text(
                "Move between WGS84, GCJ-02, and BD-09. Calculate areas, distances, and intersections with one focused library.",
                "自由转换 WGS84、GCJ-02 和 BD-09，一个核心库即可完成面积、距离与交点计算。",
              )
            }}
          </p>
          <div class="feature-tags"><span>WGS84</span><span>GCJ-02</span><span>BD-09</span></div>
        </article>
        <article>
          <span class="feature-icon"><UiIcon name="layers" :size="24" /></span>
          <h3>{{ text("Your data. Any format.", "让数据，自由流动。") }}</h3>
          <p>
            {{
              text(
                "Bring GeoJSON, shapefiles, CAD, and more into the same workflow. Import, inspect, transform, and export.",
                "将 GeoJSON、Shapefile、CAD 等格式纳入同一工作流，轻松导入、查看、转换和导出。",
              )
            }}
          </p>
          <div class="feature-tags">
            <span>GeoJSON</span><span>SHP</span><span>CAD</span><span>+4</span>
          </div>
        </article>
        <article>
          <span class="feature-icon"><UiIcon name="cursor" :size="24" /></span>
          <h3>{{ text("Less reading. More trying.", "让想法，即刻可见。") }}</h3>
          <p>
            {{
              text(
                "A real map, real tools, and instant feedback. Try the plugins, draw a shape, or drop in your own data.",
                "真实的地图、实用的工具与即时反馈。体验插件，绘制几何，或者直接导入自己的数据。",
              )
            }}
          </p>
          <RouterLink class="text-link" to="/demo"
            >{{ text("Open the playground", "打开在线体验") }}<UiIcon name="arrow" :size="16"
          /></RouterLink>
        </article>
      </div>
    </section>

    <section id="packages" class="packages-section page-width">
      <div class="section-heading">
        <div>
          <p class="eyebrow">{{ text("SMALL PACKAGES. BIG IDEAS.", "小巧工具，大有可为。") }}</p>
          <h2>{{ text("Give your map a little more.", "为地图，添加一点不同。") }}</h2>
        </div>
        <span class="outline-badge">{{
          text("3 plugins · One toolkit", "3 个插件 · 一套工具")
        }}</span>
      </div>
      <div class="package-grid">
        <article
          v-for="pkg in packages"
          :key="pkg.id"
          class="package-card"
          :class="`tone-${pkg.tone}`"
        >
          <div class="package-visual">
            <div v-if="pkg.id === 'picture'" class="mini-pins">
              <span v-for="index in 5" :key="index"><UiIcon name="pin" :size="26" /></span>
            </div>
            <div v-else-if="pkg.id === 'vectors'" class="mini-tiles">
              <span v-for="index in 9" :key="index"></span><UiIcon name="grid" :size="30" />
            </div>
            <div v-else class="mini-glow"><i></i><i></i><UiIcon name="pin" :size="28" /></div>
            <span class="package-index">{{ pkg.number }} / 03</span>
          </div>
          <div class="package-card-content">
            <span class="package-tag">{{ text(...pkg.tag) }}</span>
            <h3>{{ text(...pkg.title) }}</h3>
            <p>{{ text(...pkg.description) }}</p>
            <RouterLink :to="{ path: '/demo', query: { plugin: pkg.id } }" class="text-link"
              >{{ text("Try it live", "在线体验") }}<UiIcon name="arrow" :size="16"
            /></RouterLink>
          </div>
          <div class="package-card-footer">
            <UiIcon name="code" :size="14" /><code>{{ pkg.name }}</code>
          </div>
        </article>
      </div>
    </section>

    <section class="start-section page-width">
      <div>
        <p class="eyebrow">{{ text("FROM IDEA TO YOUR FIRST MAP", "从灵感，到第一张地图") }}</p>
        <h2>{{ text("Ready when you are.", "准备好，就出发。") }}</h2>
        <p>
          {{
            text(
              "Start with the code. Or start with a click.",
              "从一行代码开始，或从一次点击出发。",
            )
          }}
        </p>
        <RouterLink to="/demo" class="button"
          >{{ text("Let’s build something spatial", "开始构建你的地图")
          }}<UiIcon name="arrow" :size="18"
        /></RouterLink>
      </div>
      <div class="quickstart">
        <div class="quickstart-title">
          <span><UiIcon name="terminal" :size="15" />{{ text("YOUR TERMINAL", "你的终端") }}</span
          ><button
            class="icon-button"
            @click="copyCommand"
            :aria-label="text('Copy clone command', '复制克隆命令')"
          >
            <UiIcon :name="copied ? 'check' : 'copy'" :size="16" />
          </button>
        </div>
        <div class="terminal-code">
          <p class="code-comment">
            # {{ text("A new map starts here", "一张新地图，从这里开始") }}
          </p>
          <p>
            <span>$</span> git clone
            <span class="terminal-url">https://github.com/brandonxiang/wgis-kit.git</span>
          </p>
          <p><span>$</span> cd wgis-kit && pnpm install</p>
          <p><span>$</span> pnpm dev<span class="terminal-cursor"></span></p>
        </div>
        <div class="terminal-footer" role="status">
          <span class="status-dot"></span
          >{{
            copied
              ? text("Clone command copied", "克隆命令已复制")
              : text("No API key required to get started", "无需 API Key，即可开始")
          }}
        </div>
      </div>
    </section>

    <footer class="site-footer page-width">
      <RouterLink to="/" class="brand"
        ><span class="brand-symbol"><UiIcon name="layers" :size="18" /></span
        ><span
          >wgis<span class="brand-muted">kit</span><span class="brand-dot">.</span></span
        ></RouterLink
      >
      <p>{{ text("Made for developers. Open to everyone.", "为开发者而造，向每个人开放。") }}</p>
      <div>
        <a href="https://github.com/brandonxiang/wgis-kit" target="_blank" rel="noopener noreferrer"
          >GitHub<UiIcon name="external" :size="12" /></a
        ><a
          href="https://github.com/brandonxiang/wgis-kit/blob/master/LICENSE"
          target="_blank"
          rel="noopener noreferrer"
          >MIT {{ text("License", "许可证") }}</a
        ><span>© {{ new Date().getFullYear() }} wgis-kit</span>
      </div>
    </footer>
  </main>
</template>
