"use client";
import { useState, useCallback } from "react";
import CodeBlock from "@/components/CodeBlock";

/* ─────────── helpers ─────────── */
const Badge = ({ children }) => (
  <span className="inline-block bg-primary/20 text-primary-light px-3 py-1 rounded-full text-xs font-bold shrink-0">
    {children}
  </span>
);

const SectionCard = ({ badge, title, explanation, children }) => (
  <section className="rounded-2xl border border-border bg-card p-6 space-y-5">
    <div className="flex items-center gap-3 border-b border-border pb-4">
      <Badge>{badge}</Badge>
      <h2 className="text-xl font-bold text-text">{title}</h2>
    </div>
    {explanation && <p className="text-sm text-text-muted leading-relaxed">{explanation}</p>}
    {children}
  </section>
);

const KeyValue = ({ title, children }) => (
  <div className="bg-surface border-l-4 border-primary rounded-lg p-4 text-sm space-y-2">
    {title && <p className="font-bold text-text">{title}</p>}
    {children}
  </div>
);

const Control = ({ label, children }) => (
  <div className="flex flex-col gap-1 min-w-[180px]">
    <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">{label}</label>
    {children}
  </div>
);

const selectCls =
  "bg-surface border border-border text-text rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
const rangeCls = "w-full accent-primary cursor-pointer";
const valueBadge =
  "inline-block bg-primary text-white text-xs font-bold px-2 py-0.5 rounded min-w-[48px] text-center";

/* ════════════════════════════════════════════
   TEMA 1 — Unidades de Longitud
   ════════════════════════════════════════════ */
function Tema1() {
  const [basePx, setBasePx] = useState(16);

  const remVal = (r) => (r * basePx).toFixed(1);

  return (
    <SectionCard
      badge="Tema 1"
      title='Unidades de Longitud: px vs rem vs em'
      explanation="Las unidades relativas (rem y em) son fundamentales para la accesibilidad. Permiten que el usuario ajuste el tamaño de fuente global y todo escale proporcionalmente."
    >
      {/* REM vs EM visual comparison */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* REM */}
        <div className="border-2 border-blue-500 rounded-xl p-4 bg-blue-500/5">
          <h4 className="font-bold text-blue-400 mb-2">⭐ REM = &quot;Root&quot; (RAÍZ)</h4>
          <p className="text-sm text-text-muted mb-3">
            <strong className="text-text">SIEMPRE pregunta:</strong> ¿Cuál es el tamaño del <code className="text-accent-light">&lt;html&gt;</code>?
          </p>
          <div className="bg-surface rounded-lg p-3 font-mono text-xs text-center space-y-2">
            <div className="bg-blue-600 text-white p-2 rounded font-bold">&lt;html&gt; = {basePx}px</div>
            <div className="text-text-muted">↓ (REM siempre mira aquí)</div>
            <div className="border-2 border-dashed border-blue-500/50 p-2 rounded text-text">.card &#123; 1.2rem &#125;</div>
            <div className="text-text-muted">↓</div>
            <div className="border-2 border-dashed border-blue-500/50 p-2 rounded text-text">.button &#123; 1rem &#125;</div>
          </div>
          <div className="mt-3 bg-yellow-500/10 border border-yellow-500/20 rounded p-2 text-xs text-text-muted">
            ✅ <strong>1rem = {basePx}px</strong><br/>
            ✅ <strong>1.2rem = {remVal(1.2)}px</strong><br/>
            ✅ No importa dónde esté el elemento
          </div>
        </div>

        {/* EM */}
        <div className="border-2 border-red-500 rounded-xl p-4 bg-red-500/5">
          <h4 className="font-bold text-red-400 mb-2">🎯 EM = &quot;Element&quot; (PADRE)</h4>
          <p className="text-sm text-text-muted mb-3">
            <strong className="text-text">SIEMPRE pregunta:</strong> ¿Cuál es el tamaño de mi <code className="text-accent-light">PADRE</code>?
          </p>
          <div className="bg-surface rounded-lg p-3 font-mono text-xs space-y-2">
            <div className="bg-red-600 text-white p-2 rounded font-bold text-center">&lt;html&gt; = {basePx}px</div>
            <div className="text-text-muted text-center">↓</div>
            <div className="border-2 border-red-500/50 p-2 rounded text-text text-center">
              <strong>.card &#123; 1.2rem = {remVal(1.2)}px &#125;</strong>
              <div className="text-[10px] text-text-muted mt-0.5">(padre de button)</div>
            </div>
            <div className="text-text-muted text-center">↓</div>
            <div className="border-2 border-dashed border-red-500/50 p-2 rounded text-center">
              <strong className="text-red-400">.button &#123; 1em = {remVal(1.2)}px &#125;</strong>
              <div className="text-[10px] text-text-muted mt-0.5">(1em aquí = padre {remVal(1.2)}px)</div>
            </div>
          </div>
          <div className="mt-3 bg-red-500/10 border border-red-500/20 rounded p-2 text-xs text-text-muted">
            ⚠️ <strong>1em = padre</strong><br/>
            ⚠️ <strong>1em en button = {remVal(1.2)}px</strong><br/>
            ⚠️ Depende del contexto
          </div>
        </div>
      </div>

      {/* Interactive slider */}
      <div className="bg-surface rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-4">
          <Control label="Tamaño base del HTML">
            <input
              type="range"
              min={10}
              max={28}
              value={basePx}
              onChange={(e) => setBasePx(Number(e.target.value))}
              className={rangeCls}
            />
          </Control>
          <span className={valueBadge}>{basePx}px</span>
          <button
            onClick={() => setBasePx(16)}
            className="bg-red-500/20 text-red-400 text-xs font-bold px-3 py-1 rounded hover:bg-red-500/30 transition"
          >
            ↺ Reset
          </button>
        </div>

        {/* Live demo boxes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Título (28px)", size: "28px", unit: "px", color: "blue" },
            { label: `Título (1.75rem = ${remVal(1.75)}px)`, size: `${1.75 * basePx}px`, unit: "rem", color: "purple" },
            { label: "Texto (14px)", size: "14px", unit: "px", color: "blue" },
            { label: `Texto (0.875rem = ${remVal(0.875)}px)`, size: `${0.875 * basePx}px`, unit: "rem", color: "purple" },
          ].map((item, i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-3">
              <span className="text-[10px] uppercase tracking-wider text-text-muted font-bold">{item.unit}</span>
              <p className="font-semibold text-text mt-1" style={{ fontSize: item.size }}>
                {item.unit === "px" ? "Hola" : "Hola"}
              </p>
              <span className="text-[11px] text-text-muted mt-1 block">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 2 — Media Queries
   ════════════════════════════════════════════ */
function Tema2() {
  const [width, setWidth] = useState(768);

  const breakpoint =
    width < 768 ? { label: "📱 Mobile (<768px)", color: "text-yellow-400", bg: "bg-yellow-500/10" }
    : width < 1024 ? { label: "📱 Tablet (768–1023px)", color: "text-blue-400", bg: "bg-blue-500/10" }
    : { label: "🖥️ Desktop (≥1024px)", color: "text-green-400", bg: "bg-green-500/10" };

  const cols = width < 768 ? 1 : width < 1024 ? 2 : 3;
  const gradients = [
    "from-purple-600 to-indigo-600",
    "from-pink-500 to-rose-500",
    "from-cyan-500 to-blue-500",
  ];

  return (
    <SectionCard
      badge="Tema 2"
      title="Media Queries: Responsive Design"
      explanation="Las media queries permiten adaptar el diseño a diferentes tamaños de pantalla. El enfoque mobile-first (usar min-width) es más mantenible y eficiente."
    >
      <KeyValue title="Breakpoints típicos:">
        <ul className="list-disc list-inside text-text-muted space-y-1">
          <li><strong className="text-text">Mobile:</strong> 0 – 767px</li>
          <li><strong className="text-text">Tablet:</strong> 768px – 1023px</li>
          <li><strong className="text-text">Desktop:</strong> 1024px+</li>
        </ul>
      </KeyValue>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
        <div className="space-y-4">
          <div className="bg-surface rounded-xl p-4 flex flex-wrap items-center gap-4">
            <Control label="Ancho de pantalla simulado">
              <input type="range" min={320} max={1400} value={width} onChange={(e) => setWidth(Number(e.target.value))} className={rangeCls} />
            </Control>
            <span className={`${valueBadge}`}>{width}px</span>
            <span className={`text-xs font-bold px-2 py-1 rounded ${breakpoint.bg} ${breakpoint.color}`}>
              {breakpoint.label}
            </span>
          </div>

          {/* demo container */}
          <div className="border-2 border-border rounded-xl overflow-hidden mx-auto transition-all duration-300" style={{ width: Math.min(width, 800) }}>
            <div className="p-3 flex flex-wrap gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br ${gradients[i]} text-white rounded-lg font-bold text-center flex items-center justify-center min-h-[120px] p-4 transition-all duration-300`}
                  style={{ flex: cols === 1 ? "1 1 100%" : cols === 2 ? "1 1 calc(50% - 6px)" : "1 1 calc(33.333% - 8px)" }}
                >
                  Columna {i + 1}
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-text-muted italic">
            <strong>Mobile (&lt;768px):</strong> 1 columna · <strong>Tablet (768–1023px):</strong> 2 columnas · <strong>Desktop (≥1024px):</strong> 3 columnas
          </p>
        </div>

        <CodeBlock language="css">{`/* Mobile First */
.column { width: 100%; }

@media (min-width: 768px) {
  .column { width: 50%; }
}

@media (min-width: 1024px) {
  .column { width: 33.333%; }
}`}</CodeBlock>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 3 — Flexbox
   ════════════════════════════════════════════ */
function Tema3() {
  const [dir, setDir] = useState("row");
  const [justify, setJustify] = useState("flex-start");
  const [align, setAlign] = useState("center");
  const [wrap, setWrap] = useState("nowrap");
  const [gap, setGap] = useState(10);

  return (
    <SectionCard
      badge="Tema 3"
      title="Flexbox: Propiedades del Contenedor"
      explanation="Flexbox es el layout 1D más utilizado. Controla cómo se distribuyen los ítems en una dimensión (fila o columna) y cómo se alinean."
    >
      <KeyValue title="Propiedades clave del contenedor:">
        <ul className="list-disc list-inside text-text-muted space-y-1 text-xs">
          <li><code className="text-accent-light">display: flex</code> → activa el modelo flexible</li>
          <li><code className="text-accent-light">flex-direction</code> → dirección del eje principal</li>
          <li><code className="text-accent-light">justify-content</code> → alineación eje principal</li>
          <li><code className="text-accent-light">align-items</code> → alineación eje cruzado</li>
          <li><code className="text-accent-light">flex-wrap</code> → salto de línea</li>
          <li><code className="text-accent-light">gap</code> → espacio entre ítems</li>
        </ul>
      </KeyValue>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
        <div className="space-y-4">
          {/* Controls */}
          <div className="bg-surface rounded-xl p-4 flex flex-wrap gap-4">
            <Control label="flex-direction">
              <select value={dir} onChange={(e) => setDir(e.target.value)} className={selectCls}>
                {["row", "row-reverse", "column", "column-reverse"].map((v) => <option key={v}>{v}</option>)}
              </select>
            </Control>
            <Control label="justify-content">
              <select value={justify} onChange={(e) => setJustify(e.target.value)} className={selectCls}>
                {["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"].map((v) => <option key={v}>{v}</option>)}
              </select>
            </Control>
            <Control label="align-items">
              <select value={align} onChange={(e) => setAlign(e.target.value)} className={selectCls}>
                {["flex-start", "center", "flex-end", "stretch"].map((v) => <option key={v}>{v}</option>)}
              </select>
            </Control>
            <Control label="flex-wrap">
              <select value={wrap} onChange={(e) => setWrap(e.target.value)} className={selectCls}>
                {["nowrap", "wrap", "wrap-reverse"].map((v) => <option key={v}>{v}</option>)}
              </select>
            </Control>
            <Control label="gap">
              <div className="flex items-center gap-2">
                <input type="range" min={0} max={40} value={gap} onChange={(e) => setGap(Number(e.target.value))} className={rangeCls} />
                <span className={valueBadge}>{gap}px</span>
              </div>
            </Control>
          </div>

          {/* Demo */}
          <div
            className="border-2 border-dashed border-border rounded-xl p-4 min-h-[280px]"
            style={{ display: "flex", flexDirection: dir, justifyContent: justify, alignItems: align, flexWrap: wrap, gap }}
          >
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-lg"
                style={{ minWidth: 60, minHeight: 60, flex: "0 0 auto" }}
              >
                {n}
              </div>
            ))}
          </div>
        </div>

        <CodeBlock language="css">{`.container {
  display: flex;
  flex-direction: ${dir};
  justify-content: ${justify};
  align-items: ${align};
  flex-wrap: ${wrap};
  gap: ${gap}px;
}`}</CodeBlock>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 4 — CSS Grid
   ════════════════════════════════════════════ */
function Tema4() {
  const columnOptions = [
    "1fr 1fr 1fr",
    "2fr 1fr 1fr",
    "200px 1fr 200px",
    "repeat(4, 1fr)",
    "1fr 2fr",
  ];
  const [cols, setCols] = useState(columnOptions[0]);
  const [gridGap, setGridGap] = useState(10);

  return (
    <SectionCard
      badge="Tema 4"
      title="CSS Grid: Introducción"
      explanation="CSS Grid es el layout 2D más potente. Controla ambas dimensiones (filas y columnas) simultáneamente, ideal para layouts complejos."
    >
      <KeyValue title="Propiedades clave:">
        <ul className="list-disc list-inside text-text-muted space-y-1 text-xs">
          <li><code className="text-accent-light">display: grid</code> → activa el modelo grid</li>
          <li><code className="text-accent-light">grid-template-columns</code> → define columnas</li>
          <li><code className="text-accent-light">grid-template-rows</code> → define filas</li>
          <li><code className="text-accent-light">gap</code> → espacio entre filas y columnas</li>
          <li><code className="text-accent-light">grid-auto-flow</code> → colocación automática</li>
        </ul>
      </KeyValue>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5">
        <div className="space-y-4">
          <div className="bg-surface rounded-xl p-4 flex flex-wrap gap-4">
            <Control label="grid-template-columns">
              <select value={cols} onChange={(e) => setCols(e.target.value)} className={selectCls}>
                {columnOptions.map((v) => <option key={v}>{v}</option>)}
              </select>
            </Control>
            <Control label="gap">
              <div className="flex items-center gap-2">
                <input type="range" min={0} max={30} value={gridGap} onChange={(e) => setGridGap(Number(e.target.value))} className={rangeCls} />
                <span className={valueBadge}>{gridGap}px</span>
              </div>
            </Control>
          </div>

          <div
            className="border-2 border-dashed border-border rounded-xl p-4"
            style={{ display: "grid", gridTemplateColumns: cols, gap: gridGap }}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-lg min-h-[80px]"
              >
                {n}
              </div>
            ))}
          </div>
        </div>

        <CodeBlock language="css">{`.container {
  display: grid;
  grid-template-columns: ${cols};
  gap: ${gridGap}px;
}

/* Grid vs Flexbox:
   - Flexbox: layout 1D (fila O columna)
   - Grid: layout 2D (fila Y columna) */`}</CodeBlock>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 5 — Grid Responsive
   ════════════════════════════════════════════ */
function Tema5() {
  const [width, setWidth] = useState(800);

  const gridStyle =
    width < 768
      ? { gridTemplateColumns: "1fr", gridTemplateRows: "auto auto auto auto" }
      : width < 1024
        ? { gridTemplateColumns: "200px 1fr", gridTemplateRows: "auto auto auto" }
        : { gridTemplateColumns: "200px 1fr", gridTemplateRows: "60px 1fr 60px" };

  const modeLabel =
    width < 768 ? "📱 Mobile — 1 columna" : width < 1024 ? "📱 Tablet — nav + main" : "🖥️ Desktop — layout clásico";

  return (
    <SectionCard
      badge="Tema 5"
      title="Grid + Media Queries: Layout Adaptativo"
      explanation="Combinar Grid con media queries permite layouts sofisticados que se adapten a cualquier dispositivo."
    >
      <KeyValue title="Ejemplo: diseño de gimnasio">
        <ul className="list-disc list-inside text-text-muted space-y-1 text-xs">
          <li><strong className="text-text">Mobile:</strong> 1 columna (header, nav, main, footer apilados)</li>
          <li><strong className="text-text">Tablet:</strong> 2 columnas (nav lateral + contenido)</li>
          <li><strong className="text-text">Desktop:</strong> Header a todo ancho, nav+main en paralelo, footer a todo ancho</li>
        </ul>
      </KeyValue>

      <div className="space-y-5">
        <div className="space-y-4">
          <div className="bg-surface rounded-xl p-4 flex flex-wrap items-center gap-4">
            <Control label="Simular tamaño">
              <input type="range" min={320} max={1200} value={width} onChange={(e) => setWidth(Number(e.target.value))} className={rangeCls} />
            </Control>
            <span className={valueBadge}>{width}px</span>
            <span className="text-xs text-text-muted font-semibold">{modeLabel}</span>
          </div>

          <div
            className="border-2 border-border rounded-xl overflow-hidden mx-auto transition-all duration-300"
            style={{ width: `min(${width}px, 100%)`, maxWidth: 700, display: "grid", gap: "0.5rem", padding: "0.5rem", ...gridStyle }}
          >
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg flex items-center justify-center font-bold min-h-[50px] text-sm" style={{ gridColumn: "1 / -1" }}>
              Header (Gimnasio ActivaFit)
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-lg flex items-center justify-center font-bold min-h-[50px] text-sm">
              Nav
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-lg flex items-center justify-center font-bold min-h-[80px] text-sm">
              Main Content
            </div>
            <div className="bg-gradient-to-r from-emerald-500 to-teal-400 text-white rounded-lg flex items-center justify-center font-bold min-h-[50px] text-sm" style={{ gridColumn: "1 / -1" }}>
              Footer © 2025
            </div>
          </div>

          <p className="text-xs text-text-muted italic">
            <strong>Mobile (&lt;768px):</strong> 1 col · <strong>Tablet (768–1023px):</strong> nav + main · <strong>Desktop (≥1024px):</strong> Layout clásico
          </p>
        </div>

        <CodeBlock language="css">{`/* Mobile-first */
.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .layout {
    grid-template-columns: 200px 1fr;
  }
  .layout-header { grid-column: 1/-1; }
  .layout-footer { grid-column: 1/-1; }
}

/* Desktop */
@media (min-width: 1024px) {
  .layout {
    grid-template-columns: 200px 1fr;
    grid-template-rows: 60px 1fr 60px;
  }
}`}</CodeBlock>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 6 — Bootstrap
   ════════════════════════════════════════════ */
function Tema6() {
  const [bsWidth, setBsWidth] = useState(600);

  const resolveSpan = (base, rules) => {
    let span = base;
    for (const [bp, s] of rules) {
      if (bsWidth >= bp) span = s;
    }
    return span;
  };

  const bpColor =
    bsWidth < 576 ? "text-red-400" : bsWidth < 768 ? "text-yellow-400" : bsWidth < 992 ? "text-green-400" : bsWidth < 1200 ? "text-blue-400" : "text-cyan-400";

  const activities = [
    { emoji: "💪", name: "Crossfit", desc: "Alta intensidad", color: "#dc3545" },
    { emoji: "🧘", name: "Yoga", desc: "Flexibilidad", color: "#28a745" },
    { emoji: "🚴", name: "Spinning", desc: "Resistencia", color: "#0d6efd" },
  ];

  const bsButtons = [
    { label: "Primary", bg: "#0d6efd" },
    { label: "Secondary", bg: "#6c757d" },
    { label: "Success", bg: "#28a745" },
    { label: "Warning", bg: "#ffc107", text: "#131320" },
    { label: "Danger", bg: "#dc3545" },
    { label: "Info", bg: "#17a2b8" },
    { label: "Light", bg: "#e6edf3", text: "#131320", border: true },
    { label: "Dark", bg: "#212529" },
  ];

  return (
    <SectionCard
      badge="Tema 6"
      title="Bootstrap: Framework CSS Completo"
      explanation="Bootstrap es un framework con componentes pre-diseñados (botones, cards, modales, navbars...). Incluye estilos completos, Grid system y JavaScript."
    >
      <KeyValue title="🚀 Características principales:">
        <ul className="space-y-1 text-text-muted text-xs">
          <li>📐 <strong className="text-text">Grid system:</strong> 12 columnas, responsive automático</li>
          <li>🎨 <strong className="text-text">Componentes:</strong> botones, cards, formularios, navbars, modales</li>
          <li>🎯 <strong className="text-text">Utilidades:</strong> márgenes, padding, flexbox, displays</li>
          <li>⚙️ <strong className="text-text">JavaScript:</strong> dropdowns, modales, carruseles interactivos</li>
        </ul>
      </KeyValue>

      <div className="space-y-6">
        {/* Ejemplo 1: Cards */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 1: Grid y Cards con Bootstrap</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {activities.map((a) => (
              <div key={a.name} className="border-2 rounded-lg p-4 text-center" style={{ borderColor: a.color }}>
                <div className="text-3xl mb-2">{a.emoji}</div>
                <strong className="text-text">{a.name}</strong>
                <p className="text-xs text-text-muted mt-1">{a.desc}</p>
                <button className="mt-2 w-full text-white text-xs font-bold py-2 rounded" style={{ background: a.color }}>
                  btn-{a.name === "Crossfit" ? "danger" : a.name === "Yoga" ? "success" : "primary"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Ejemplo 2: Navbar */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 2: Navbar + Colores Bootstrap</h3>
          <div className="bg-[#212529] text-white p-4 rounded-lg ring-1 ring-white/10">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold">Mi Gimnasio</span>
              <div className="flex gap-4 text-sm">
                <span>Inicio</span><span>Clases</span><span>Contacto</span>
              </div>
            </div>
            <small className="opacity-60 text-xs">bg-dark (fondo oscuro predefinido)</small>
          </div>
        </div>

        {/* Ejemplo 3: Botones */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 3: Variantes de Botones</h3>
          <div className="flex flex-wrap gap-2">
            {bsButtons.map((b) => (
              <button
                key={b.label}
                className="text-xs font-bold px-3 py-2 rounded"
                style={{ background: b.bg, color: b.text || "white", border: b.border ? "1px solid #ddd" : "none" }}
              >
                {b.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-text-muted mt-2">Cada botón tiene semántica: primary, success, danger, info, etc.</p>
        </div>

        {/* Ejemplo 4: Grid interactivo */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 4: Sistema de Columnas (Grid 12) — Interactivo</h3>
          <div className="bg-surface rounded-xl p-4 flex flex-wrap items-center gap-4 mb-4">
            <Control label="Ancho">
              <input type="range" min={280} max={1000} value={bsWidth} onChange={(e) => setBsWidth(Number(e.target.value))} className={rangeCls} />
            </Control>
            <span className={`font-bold text-sm ${bpColor}`}>{bsWidth}px</span>
            <button
              onClick={() => setBsWidth(600)}
              className="bg-gray-500/20 text-text-muted text-xs font-bold px-3 py-1 rounded hover:bg-gray-500/30 transition"
            >
              Reiniciar
            </button>
          </div>

          <div
            className="border-2 border-dashed border-blue-500/50 rounded-xl p-3 mx-auto transition-all duration-300"
            style={{ width: Math.min(bsWidth, 800) }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: "0.5rem" }}>
              {/* col-12 */}
              <div style={{ gridColumn: "span 12" }} className="bg-blue-600 text-white p-3 rounded text-center text-xs">
                <strong>col-12</strong> — Siempre fullwidth
              </div>
              {/* col-md-6 x2 */}
              {[0, 1].map((i) => (
                <div
                  key={`md6-${i}`}
                  style={{ gridColumn: `span ${resolveSpan(12, [[768, 6]])}` }}
                  className="bg-green-600 text-white p-3 rounded text-xs transition-all duration-300"
                >
                  <strong>col-md-6</strong> (≥768px)<br/>
                  <span className="opacity-80">12 en móvil, 6 en tablet+</span>
                </div>
              ))}
              {/* col-lg-4 x3 */}
              {[0, 1, 2].map((i) => (
                <div
                  key={`lg4-${i}`}
                  style={{ gridColumn: `span ${resolveSpan(12, [[768, 6], [992, 4]])}` }}
                  className="bg-amber-400 text-amber-950 p-3 rounded text-xs transition-all duration-300"
                >
                  <strong>col-lg-4</strong> (≥992px)<br/>
                  <span className="opacity-70">12→6→4</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border-l-4 border-blue-500 rounded p-3 mt-3 text-xs text-text-muted">
            🔹 <strong>Móvil</strong> (&lt;576px): col-12 = fullwidth ·&nbsp;
            🟢 <strong>Tablet</strong> (768px+): col-md-6 = 50% ·&nbsp;
            🟡 <strong>Desktop</strong> (992px+): col-lg-4 = 33.33%
          </div>
        </div>
      </div>

      <CodeBlock language="html">{`<!-- Grid con Bootstrap: 12 columnas -->
<div class="container">
  <div class="row">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">Crossfit</h5>
          <p class="card-text">Alta intensidad</p>
          <button class="btn btn-danger">Más info</button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Navbar Bootstrap -->
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <a class="navbar-brand" href="#">Mi Gimnasio</a>
</nav>`}</CodeBlock>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 7 — Tailwind CSS
   ════════════════════════════════════════════ */
function Tema7() {
  const [twWidth, setTwWidth] = useState(320);

  const twCols = twWidth >= 1024 ? 3 : twWidth >= 768 ? 2 : 1;
  const twColor = twWidth >= 1024 ? "text-blue-400" : twWidth >= 768 ? "text-green-400" : twWidth >= 640 ? "text-yellow-400" : "text-red-400";

  return (
    <SectionCard
      badge="Tema 7"
      title="Tailwind CSS: Enfoque Utility-First"
      explanation="Tailwind es un framework CSS basado en utilidades. En lugar de escribir CSS, combinas clases predefinidas en el HTML."
    >
      <KeyValue title="🎨 Cómo funciona Tailwind:">
        <ul className="space-y-1 text-text-muted text-xs">
          <li>🏷️ <strong className="text-text">Clases de utilidad:</strong> <code className="text-accent-light">bg-blue-500</code>, <code className="text-accent-light">text-white</code>, <code className="text-accent-light">p-4</code></li>
          <li>⚡ <strong className="text-text">Velocidad:</strong> no escribes CSS manual</li>
          <li>📏 <strong className="text-text">Consistencia:</strong> espacios, colores, tipografía predefinidos</li>
          <li>🎯 <strong className="text-text">Responsive:</strong> <code className="text-accent-light">md:text-2xl lg:flex</code></li>
          <li>🔧 <strong className="text-text">Customizable:</strong> personaliza en <code className="text-accent-light">tailwind.config.js</code></li>
        </ul>
      </KeyValue>

      <div className="space-y-6">
        {/* Card básica */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 1: Card Básica</h3>
          <p className="text-xs text-text-muted mb-2"><strong>Clases:</strong> bg-white, border, rounded-lg, p-6, max-w-sm, shadow</p>
          <div className="bg-surface-lighter border border-border rounded-lg p-6 max-w-xs shadow-lg shadow-black/30">
            <h4 className="text-text font-semibold mb-1">Clase de Yoga</h4>
            <p className="text-text-muted text-sm mb-3">Lunes a viernes, 18:00</p>
            <button className="w-full bg-blue-500 text-white py-2 rounded font-medium text-sm hover:bg-blue-600 transition">
              Reservar ahora
            </button>
          </div>
        </div>

        {/* Grid responsive interactivo */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 2: Grid Responsive — Interactivo</h3>
          <div className="bg-surface rounded-xl p-4 flex flex-wrap items-center gap-4 mb-4">
            <Control label="Ancho">
              <input type="range" min={280} max={1100} value={twWidth} onChange={(e) => setTwWidth(Number(e.target.value))} className={rangeCls} />
            </Control>
            <span className={`font-bold text-sm ${twColor}`}>{twWidth}px</span>
            <button onClick={() => setTwWidth(320)} className="bg-gray-500/20 text-text-muted text-xs font-bold px-3 py-1 rounded hover:bg-gray-500/30 transition">
              Reiniciar
            </button>
          </div>

          <div
            className="border-2 border-dashed border-blue-500/50 rounded-xl p-3 mx-auto transition-all duration-300"
            style={{ width: Math.min(twWidth, 800) }}
          >
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${twCols}, 1fr)`, gap: "1rem" }} className="transition-all duration-300">
              {["Tarjeta 1", "Tarjeta 2", "Tarjeta 3", "Tarjeta 4", "Tarjeta 5"].map((t, i) => (
                <div
                  key={t}
                  className={`${i < 2 ? "bg-blue-500" : "bg-emerald-500"} text-white p-5 rounded-lg text-center font-semibold`}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border-l-4 border-blue-500 rounded p-3 mt-3 text-xs text-text-muted">
            🔴 <strong>Móvil</strong> (&lt;768px): 1 columna ·&nbsp;
            🟡 <strong>Tablet</strong> (768–1023px): 2 columnas ·&nbsp;
            🟢 <strong>Desktop</strong> (≥1024px): 3 columnas
          </div>
        </div>

        {/* Alertas */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 3: Alertas con Colores</h3>
          <div className="space-y-2">
            <div className="border-l-4 border-blue-400 bg-blue-500/10 p-3 rounded text-sm">
              <strong className="text-blue-300">ℹ️ Info:</strong>{" "}
              <span className="text-blue-200">Utiliza clases de información</span>
            </div>
            <div className="border-l-4 border-green-400 bg-green-500/10 p-3 rounded text-sm">
              <strong className="text-green-300">✓ Success:</strong>{" "}
              <span className="text-green-200">Operación completada correctamente</span>
            </div>
            <div className="border-l-4 border-red-400 bg-red-500/10 p-3 rounded text-sm">
              <strong className="text-red-300">✕ Error:</strong>{" "}
              <span className="text-red-200">Error en la operación</span>
            </div>
          </div>
        </div>

        {/* Flexbox */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">✅ Ejemplo 4: Flexbox con Espaciado</h3>
          <div className="flex justify-between items-center bg-surface-lighter px-5 py-3 rounded-lg border border-border">
            <div>
              <small className="text-text-muted text-xs">Usuario:</small>
              <p className="text-text font-semibold text-sm m-0">Juan Pérez</p>
            </div>
            <div className="flex gap-2">
              <button className="bg-blue-500 text-white px-3 py-1.5 rounded text-xs font-medium">Editar</button>
              <button className="bg-red-500 text-white px-3 py-1.5 rounded text-xs font-medium">Eliminar</button>
            </div>
          </div>
        </div>
      </div>

      <CodeBlock language="html">{`<!-- Card con Tailwind -->
<div class="bg-white border rounded-lg p-6 max-w-sm shadow">
  <h4 class="text-lg font-bold mb-2">Clase de Yoga</h4>
  <p class="text-gray-500 mb-4">Lunes a viernes, 18:00</p>
  <button class="w-full bg-blue-500 text-white py-3 rounded
                 hover:bg-blue-600">
    Reservar ahora
  </button>
</div>

<!-- Grid responsive -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div>Tarjeta 1</div>
  <div>Tarjeta 2</div>
  <div>Tarjeta 3</div>
</div>

<!-- Alertas -->
<div class="bg-blue-50 border-l-4 border-blue-500 p-4">
  <strong class="text-blue-900">ℹ️ Info:</strong>
  Utiliza clases de información
</div>`}</CodeBlock>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMA 8 — SASS
   ════════════════════════════════════════════ */
function Tema8() {
  return (
    <SectionCard
      badge="Tema 8"
      title="SASS: Preprocesador CSS"
      explanation="SASS (Syntactically Awesome Style Sheets) es un preprocesador que añade características a CSS: variables, anidamiento, mixins, operaciones… El navegador lee CSS, no SASS."
    >
      <KeyValue title="✨ Ventajas principales:">
        <ul className="space-y-1 text-text-muted text-xs">
          <li>🔹 <strong className="text-text">Variables:</strong> <code className="text-accent-light">$color-primary: #0d6efd;</code> → reutilizable</li>
          <li>📦 <strong className="text-text">Anidamiento:</strong> estructura jerárquica y legible</li>
          <li>⚙️ <strong className="text-text">Mixins:</strong> reutiliza bloques de código CSS</li>
          <li>➕ <strong className="text-text">Operaciones:</strong> cálculos con colores y números</li>
          <li>📂 <strong className="text-text">Imports:</strong> divide CSS en múltiples archivos</li>
        </ul>
      </KeyValue>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-3">Ejemplo: Variables, Mixins y Anidamiento</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Botón primario", bg: "#0d6efd" },
              { label: "Botón secundario", bg: "#6c757d" },
              { label: "Botón éxito", bg: "#28a745" },
            ].map((b) => (
              <button key={b.label} className="text-white font-bold px-5 py-2.5 rounded" style={{ background: b.bg }}>
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <CodeBlock language="scss">{`// Variables SASS
$primary: #0d6efd;
$secondary: #6c757d;
$success: #28a745;
$padding: 0.75rem 1.5rem;
$radius: 4px;

// Mixin reutilizable
@mixin button-base {
  border: none;
  border-radius: $radius;
  cursor: pointer;
  padding: $padding;
  font-weight: bold;
  transition: all 0.3s ease;
}

// Estilos anidados
button {
  @include button-base;

  &.primary {
    background: $primary;
    color: white;

    &:hover {
      background: darken($primary, 10%);
    }
  }

  &.secondary { background: $secondary; }
  &.success { background: $success; }
}`}</CodeBlock>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   TEMAS 9-10 — Accesibilidad
   ════════════════════════════════════════════ */
function Temas9_10() {
  const [formData, setFormData] = useState({ name: "", activity: "", date: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.activity || !formData.date) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const ariaAttrs = [
    { code: "for + id", color: "border-blue-500", desc: "Vincula label con input. Lectores leen la label al enfocar input." },
    { code: 'aria-required="true"', color: "border-green-500", desc: "Indica a lectores que campo es obligatorio." },
    { code: "aria-describedby", color: "border-purple-500", desc: "Vincula texto de ayuda al input." },
    { code: "<fieldset> + <legend>", color: "border-orange-500", desc: "Agrupa checkbox/radio y describe el grupo." },
    { code: "aria-label", color: "border-red-500", desc: "Describe elementos sin etiqueta visible." },
    { code: 'type="date"', color: "border-cyan-500", desc: "Nativo HTML semántico. Móviles y lectores lo entienden mejor." },
  ];

  return (
    <SectionCard
      badge="Tema 9-10"
      title="Accesibilidad: Estructura Semántica & ARIA"
      explanation="La accesibilidad es crucial para que todo el mundo pueda usar tu web. Usa etiquetas semánticas y atributos ARIA cuando sea necesario."
    >
      <KeyValue title="Checklist de accesibilidad:">
        <ul className="space-y-1 text-text-muted text-xs">
          <li>✅ Usa etiquetas semánticas: <code className="text-accent-light">&lt;header&gt;</code>, <code className="text-accent-light">&lt;nav&gt;</code>, <code className="text-accent-light">&lt;main&gt;</code>, <code className="text-accent-light">&lt;article&gt;</code></li>
          <li>✅ Todo formulario debe tener <code className="text-accent-light">&lt;label&gt;</code> asociada con <code className="text-accent-light">for</code></li>
          <li>✅ Imágenes requieren <code className="text-accent-light">alt</code></li>
          <li>✅ Contraste de color: mínimo 4.5:1 para texto normal</li>
          <li>✅ Usa unidades relativas (<code className="text-accent-light">rem</code>)</li>
          <li>✅ ARIA (<code className="text-accent-light">role</code>, <code className="text-accent-light">aria-label</code>) solo cuando la semántica HTML no es suficiente</li>
          <li>✅ Testea con lectores de pantalla (NVDA, JAWS, VoiceOver)</li>
        </ul>
      </KeyValue>

      {/* Atributos de accesibilidad */}
      <div className="bg-surface rounded-xl p-4">
        <p className="font-bold text-text text-sm mb-3">📌 Atributos de accesibilidad en formularios:</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ariaAttrs.map((a) => (
            <div key={a.code} className={`bg-card border-l-4 ${a.color} rounded-lg p-3`}>
              <code className="text-accent-light text-xs font-bold">{a.code}</code>
              <p className="text-xs text-text-muted mt-1">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
        {/* Live form */}
        <div>
          <h3 className="text-sm font-bold text-primary-light border-b border-border pb-2 mb-4">Ejemplo accesible: Formulario de Reserva</h3>
          <form onSubmit={handleSubmit} aria-label="Formulario de reserva de clase" className="space-y-4 max-w-md">
            <div>
              <label htmlFor="repaso-name" className="block text-sm font-semibold text-text mb-1">
                Nombre completo <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="repaso-name"
                required
                aria-required="true"
                aria-describedby="name-help"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-surface border border-border text-text rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <small id="name-help" className="text-xs text-text-muted mt-0.5 block">Escribe tu nombre y apellido</small>
            </div>

            <div>
              <label htmlFor="repaso-activity" className="block text-sm font-semibold text-text mb-1">
                Actividad <span className="text-red-400">*</span>
              </label>
              <select
                id="repaso-activity"
                required
                aria-required="true"
                value={formData.activity}
                onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                className={selectCls + " w-full"}
              >
                <option value="">-- Selecciona una actividad --</option>
                <option value="spinning">Spinning</option>
                <option value="yoga">Yoga</option>
                <option value="crossfit">Crossfit</option>
              </select>
            </div>

            <div>
              <label htmlFor="repaso-date" className="block text-sm font-semibold text-text mb-1">
                Fecha preferida <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                id="repaso-date"
                required
                aria-required="true"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-surface border border-border text-text rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <fieldset className="border border-border rounded-lg p-3">
              <legend className="text-sm font-semibold text-text px-2">¿Necesitas equipo? (opcional)</legend>
              <div className="space-y-2 mt-2">
                {[
                  { id: "repaso-mat", label: "Tapete de yoga" },
                  { id: "repaso-weights", label: "Pesas" },
                ].map((eq) => (
                  <div key={eq.id} className="flex items-center gap-2">
                    <input type="checkbox" id={eq.id} className="w-4 h-4 accent-primary" />
                    <label htmlFor={eq.id} className="text-sm text-text">{eq.label}</label>
                  </div>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-2.5 rounded-lg text-sm hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Reservar clase
            </button>

            {submitted && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm p-3 rounded-lg">
                ✅ Reserva confirmada para <strong>{formData.name}</strong>!<br/>
                Actividad: {formData.activity} · Fecha: {formData.date}
              </div>
            )}
          </form>
        </div>

        <CodeBlock language="html">{`<form aria-label="Formulario de reserva">

  <div class="form-group">
    <label for="name">
      Nombre completo <span class="required">*</span>
    </label>
    <input
      type="text"
      id="name"
      required
      aria-required="true"
      aria-describedby="name-help"
    />
    <small id="name-help">
      Escribe tu nombre y apellido
    </small>
  </div>

  <div class="form-group">
    <label for="activity">Actividad *</label>
    <select id="activity" required
            aria-required="true">
      <option value="">Selecciona...</option>
      <option value="yoga">Yoga</option>
    </select>
  </div>

  <div class="form-group">
    <label for="date">Fecha *</label>
    <input type="date" id="date" required
           aria-required="true" />
  </div>

  <fieldset>
    <legend>¿Necesitas equipo?</legend>
    <input type="checkbox" id="mat" />
    <label for="mat">Tapete de yoga</label>
  </fieldset>

  <button type="submit">
    Reservar clase
  </button>
</form>`}</CodeBlock>
      </div>
    </SectionCard>
  );
}

/* ════════════════════════════════════════════
   MAIN EXPORT
   ════════════════════════════════════════════ */
export default function RepasoPlayground() {
  return (
    <div className="space-y-8">
      <Tema1 />
      <Tema2 />
      <Tema3 />
      <Tema4 />
      <Tema5 />
      <Tema6 />
      <Tema7 />
      <Tema8 />
      <Temas9_10 />
    </div>
  );
}
