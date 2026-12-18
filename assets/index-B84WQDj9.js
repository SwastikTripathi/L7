const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hero-map-BfJPwM4y.js","assets/preload-helper-2v0wgJIR.js","assets/preload-helper-GC761KuF.css","assets/shell-D_lVfFXE.js","assets/header-eaFGaeaX.js"])))=>i.map(i=>d[i]);
import{_ as h}from"./preload-helper-2v0wgJIR.js";import{c as u,f}from"./shell-D_lVfFXE.js";import{h as c,a as $,i as b}from"./header-eaFGaeaX.js";const g=`<pre class="shiki github-dark" tabindex="0"><code><span class="line"><span style="color:#F97583">import</span><span style="color:#E1E4E8"> { Map } </span><span style="color:#F97583">from</span><span style="color:#9ECBFF"> '@antv/l7'</span><span style="color:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#F97583">const</span><span style="color:#79B8FF"> map</span><span style="color:#F97583"> =</span><span style="color:#F97583"> new</span><span style="color:#B392F0"> Map</span><span style="color:#E1E4E8">({</span></span>
<span class="line"><span style="color:#E1E4E8">  container: </span><span style="color:#9ECBFF">'map'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">  map: { type: </span><span style="color:#9ECBFF">'none'</span><span style="color:#E1E4E8">, center: [</span><span style="color:#79B8FF">120.2</span><span style="color:#E1E4E8">, </span><span style="color:#79B8FF">30.3</span><span style="color:#E1E4E8">], zoom: </span><span style="color:#79B8FF">6</span><span style="color:#E1E4E8"> },</span></span>
<span class="line"><span style="color:#E1E4E8">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#F97583">await</span><span style="color:#E1E4E8"> map.</span><span style="color:#B392F0">addLayer</span><span style="color:#E1E4E8">({</span></span>
<span class="line"><span style="color:#E1E4E8">  id: </span><span style="color:#9ECBFF">'places'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">  type: </span><span style="color:#9ECBFF">'point'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">  data: {</span></span>
<span class="line"><span style="color:#E1E4E8">    type: </span><span style="color:#9ECBFF">'FeatureCollection'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">    features: [{</span></span>
<span class="line"><span style="color:#E1E4E8">      type: </span><span style="color:#9ECBFF">'Feature'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">      geometry: { type: </span><span style="color:#9ECBFF">'Point'</span><span style="color:#E1E4E8">, coordinates: [</span><span style="color:#79B8FF">120.2</span><span style="color:#E1E4E8">, </span><span style="color:#79B8FF">30.3</span><span style="color:#E1E4E8">] },</span></span>
<span class="line"><span style="color:#E1E4E8">    }],</span></span>
<span class="line"><span style="color:#E1E4E8">  },</span></span>
<span class="line"><span style="color:#E1E4E8">  fill: </span><span style="color:#9ECBFF">'#47d7f4'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">});</span></span></code></pre>`,v={GeoJSON:"geojson",MVT:"mvt",XYZ:"xyz",COG:"cog",glTF:"gltf-glb",PLY:"ply-las-laz",LAS:"ply-las-laz",LAZ:"ply-las-laz"},F={zh:{app:"你的应用",appChips:"React · Vue · AI 助手（Agent Skill · MCP）",toL7:"创建 Map · 添加图层",engine:"L7 3.0",engineSub:"地理空间可视化引擎",map:"Map",mapSub:"视图与相机",mapItems:"none · globe 等 4 种",layers:"Layers",layersSub:"图层",layersItems:"点 · 线 · 面 等 20+ 种",components:"Components",componentsSub:"组件",componentsItems:"弹窗 · 图例 · 缩放",data:"Data",dataSub:"数据源",dataItems:"GeoJSON 等 10+ 种",analysis:"Analysis",analysisSub:"空间分析",analysisItems:"缓冲区 · 聚类 等 20+ 种",toRender:"WebGL 2 渲染",render:"luma.gl",renderSub:"WebGL 2 渲染引擎",basemap:"底图 SDK（可选）",basemapChips:"MapLibre · Mapbox · 高德 · 天地图 · 百度 · 腾讯 · Google",sync:"相机同步"},en:{app:"Your application",appChips:"React · Vue · AI assistants (Agent Skill · MCP)",toL7:"Create a Map · add layers",engine:"L7 3.0",engineSub:"Geospatial visualization engine",map:"Map",mapSub:"Views and camera",mapItems:"none · globe · 4 total",layers:"Layers",layersSub:"Layers",layersItems:"Point · line · 20+ types",components:"Components",componentsSub:"Components",componentsItems:"Popup · legend · zoom",data:"Data",dataSub:"Data sources",dataItems:"GeoJSON · 10+ formats",analysis:"Analysis",analysisSub:"Spatial analysis",analysisItems:"Buffer · 20+ ops",toRender:"WebGL 2 rendering",render:"luma.gl",renderSub:"WebGL 2 rendering engine",basemap:"Basemap SDKs (optional)",basemapChips:"MapLibre · Mapbox · AMap · Tianditu · Baidu · Tencent · Google",sync:"Camera sync"}};function S(n){const a=F[n],l=(e,t,r,i,E="")=>`<rect x="${e}" y="${t}" width="${r}" height="${i}" rx="8" ${E} />`,p=(e,t)=>`<line x1="480" y1="${e}" x2="480" y2="${t-8}" stroke="var(--muted)" stroke-width="1.5" /><path d="M 474 ${t-10} L 486 ${t-10} L 480 ${t}" fill="var(--muted)" />`,s=(e,t,r,i="")=>`<text x="${e}" y="${t}" ${i}>${r}</text>`,o=(e,t,r,i)=>`<g>${l(e,192,152,158,'fill="var(--background)" stroke="var(--border)" stroke-width="1"')}${s(e+76,226,t,'text-anchor="middle" fill="var(--text)" font-size="16" font-weight="600"')}${s(e+76,250,r,'text-anchor="middle" fill="var(--muted)" font-size="12.5"')}${s(e+76,284,i,'text-anchor="middle" fill="var(--muted)" font-size="12"')}</g>`;return`<svg viewBox="0 0 1000 640" role="img" aria-label="${a.engine} ${a.engineSub}" font-family="var(--font-body)">
    ${l(160,16,680,76,'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${s(180,44,a.app,'fill="var(--text)" font-size="16" font-weight="600"')}
    ${s(500,72,a.appChips,'text-anchor="middle" fill="var(--muted)" font-size="13.5"')}
    ${p(92,130)}
    ${s(494,116,a.toL7,'fill="var(--muted)" font-size="12.5"')}
    ${l(80,134,840,244,'fill="rgba(198, 221, 213, 0.06)" stroke="#4d8a76" stroke-width="1.5"')}
    ${s(104,172,a.engine,'fill="var(--text)" font-size="20" font-weight="600"')}
    ${s(196,172,a.engineSub,'fill="var(--muted)" font-size="13.5"')}
    ${o(100,a.map,a.mapSub,a.mapItems)}
    ${o(262,a.layers,a.layersSub,a.layersItems)}
    ${o(424,a.components,a.componentsSub,a.componentsItems)}
    ${o(586,a.data,a.dataSub,a.dataItems)}
    ${o(748,a.analysis,a.analysisSub,a.analysisItems)}
    ${p(378,416)}
    ${s(494,402,a.toRender,'fill="var(--muted)" font-size="12.5"')}
    ${l(160,420,680,64,'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${s(180,448,a.render,'fill="var(--text)" font-size="16" font-weight="600"')}
    ${s(268,448,a.renderSub,'fill="var(--muted)" font-size="13.5"')}
    ${l(160,536,680,76,'fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 5"')}
    ${s(180,564,a.basemap,'fill="var(--text)" font-size="16" font-weight="600"')}
    ${s(500,592,a.basemapChips,'text-anchor="middle" fill="var(--muted)" font-size="13.5"')}
    <path d="M 920 256 H 952 V 574 H 848" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 5" />
    <path d="M 856 568 L 846 574 L 856 580" fill="none" stroke="var(--muted)" stroke-width="1.5" />
    <path d="M 926 250 L 920 256 L 926 262" fill="none" stroke="var(--muted)" stroke-width="1.5" />
    <text transform="rotate(-90 966 415)" x="966" y="415" text-anchor="middle" fill="var(--muted)" font-size="12.5">${a.sync}</text>
  </svg>`}function k(n){const a=u[n],l=c(n,"documentation"),p=c(n,"examples"),s=`${l}data/formats/`;return`<main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-map" id="preview" data-hero-map role="region" aria-label="${a.mapTitle}"></div>
      <div class="hero-intro container">
        <a class="release-pill" href="${c(n,"blog")}#v3"><span aria-hidden="true"></span>${a.release} <span aria-hidden="true">→</span></a>
        <h1 id="hero-title">
          <span class="hero-title-line" lang="en">
            <span class="hero-version">L7 3.0</span>
            <span class="hero-slogan">Bring Geospatial Data to Life</span>
          </span>
          <span>${a.tagline}</span>
        </h1>
        <p>${a.intro}</p>
        <div class="hero-actions">
          <a class="button primary" href="${p}">${a.exploreExamples} <span aria-hidden="true">→</span></a>
          <a class="button secondary" href="${l}quickstart/">${a.quickstart} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
    <section id="features" class="features container" aria-labelledby="features-title">
      <h2 class="section-title" id="features-title">${a.featureHeading}</h2>
      <div class="feature-grid">
        ${a.cards.map(([o,e,t])=>`<article class="feature-card" data-feature="${o}">
          <h3>${e}</h3>
          <p>${t}</p>
          <img class="feature-art" src="/features/${o.replaceAll("/","-")}.svg" width="440" height="220" alt="" loading="lazy" decoding="async" />
          <a class="card-link" href="${l}${o}/" aria-label="${e}"><span aria-hidden="true">↗</span></a>
        </article>`).join("")}
      </div>
    </section>
    <section class="data-section container" aria-labelledby="data-title">
      <div>
        <h2 class="section-title" id="data-title">${a.dataHeading}</h2>
        <p>${a.dataIntro}</p>
        <a class="text-link" href="${s}">${a.dataDocs} <span aria-hidden="true">→</span></a>
      </div>
      <div class="format-grid" aria-label="${a.dataHeading}">
        ${Object.entries(v).map(([o,e])=>`<a href="${s}#${e}">${o}</a>`).join("")}
      </div>
    </section>
    <section class="integration" aria-labelledby="integration-title">
      <div class="container integration-inner">
        <div>
          <h2 class="section-title" id="integration-title">${a.codeHeading}</h2>
          <p>${a.codeIntro}</p>
          <a class="text-link" href="${l}quickstart/">${a.quickstart} <span aria-hidden="true">→</span></a>
        </div>
        <div class="code-panel">
          <div class="panel-title">main.ts</div>
          ${g}
        </div>
      </div>
    </section>
    <section class="architecture container" aria-labelledby="architecture-title">
      <h2 class="section-title" id="architecture-title">${a.archHeading}</h2>
      <p class="arch-intro">${a.archIntro}</p>
      ${S(n)}
    </section>
  </main>`}const d=document.documentElement.lang==="zh-CN"?"zh":"en",x=document.querySelector("#site");x.innerHTML=$(d,"home")+k(d)+f(d,"home");const m=document.querySelector("[data-hero-map]");m&&h(async()=>{const{mountHeroMap:n}=await import("./hero-map-BfJPwM4y.js").then(a=>a.z);return{mountHeroMap:n}},__vite__mapDeps([0,1,2,3,4])).then(({mountHeroMap:n})=>n(m)).catch(n=>console.warn("Could not render the L7 hero map",n));const L=document.querySelector("header"),y=()=>{L.dataset.scrolled=String(window.scrollY>24)};y();window.addEventListener("scroll",y,{passive:!0});b();location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView();
