"use client";
import { useState } from "react";
import CodeBlock from "@/components/CodeBlock";

/* ─── Presets per section ─── */
const COLUMNS_PRESETS = [
  { label: "3 columnas iguales (1fr)", code: "grid-template-columns: repeat(3, 1fr);" },
  { label: "2 columnas (1fr 2fr)", code: "grid-template-columns: 1fr 2fr;" },
  { label: "4 columnas iguales", code: "grid-template-columns: repeat(4, 1fr);" },
  { label: "auto-fill minmax(150px, 1fr)", code: "grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));" },
  { label: "auto-fit minmax(150px, 1fr)", code: "grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));" },
  { label: "200px 1fr 200px", code: "grid-template-columns: 200px 1fr 200px;" },
];

const ROWS_PRESETS = [
  { label: "auto (por defecto)", code: "grid-template-rows: auto;" },
  { label: "3 filas de 100px", code: "grid-template-rows: repeat(3, 100px);" },
  { label: "auto 1fr auto", code: "grid-template-rows: auto 1fr auto;" },
  { label: "minmax(80px, auto)", code: "grid-template-rows: repeat(3, minmax(80px, auto));" },
];

const AREAS_PRESETS = [
  {
    label: "Layout clásico (header/sidebar/content/footer)",
    code: `grid-template-areas:\n    "header  header  header"\n    "sidebar content content"\n    "footer  footer  footer";\n  grid-template-columns: 200px 1fr 1fr;\n  grid-template-rows: auto 1fr auto;`,
  },
  {
    label: "Layout sin sidebar",
    code: `grid-template-areas:\n    "header  header"\n    "content content"\n    "footer  footer";\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: auto 1fr auto;`,
  },
  {
    label: "Holy grail",
    code: `grid-template-areas:\n    "header header header"\n    "nav    main   aside"\n    "footer footer footer";\n  grid-template-columns: 150px 1fr 200px;\n  grid-template-rows: auto 1fr auto;`,
  },
];

const ITEM_POS_PRESETS = [
  { label: "Ocupar 2 columnas", code: "grid-column: span 2;" },
  { label: "Ocupar 2 filas", code: "grid-row: span 2;" },
  { label: "Columnas 2 a 4", code: "grid-column: 2 / 4;" },
  { label: "Fila 1 a 3", code: "grid-row: 1 / 3;" },
  { label: "Toda la fila", code: "grid-column: 1 / -1;" },
];

const ALIGN_PRESETS = [
  { label: "justify-items: center", code: "justify-items: center;" },
  { label: "align-items: center", code: "align-items: center;" },
  { label: "place-items: center", code: "place-items: center;" },
  { label: "justify-content: space-between", code: "justify-content: space-between;" },
  { label: "place-content: center", code: "place-content: center;" },
];

/* ─── Reusable grid playground section ─── */
function GridSection({ title, explanation, presets, defaultCss, children, itemCount = 6, specialItems }) {
  const [css, setCss] = useState(defaultCss);
  const [width, setWidth] = useState(600);
  const [selectedPreset, setSelectedPreset] = useState(0);

  const applyPreset = (index) => {
    setSelectedPreset(index);
    setCss(presets[index].code);
  };

  const COLORS = [
    "bg-blue-500", "bg-emerald-500", "bg-purple-500",
    "bg-amber-500", "bg-rose-500", "bg-teal-500",
    "bg-indigo-500", "bg-orange-500", "bg-cyan-500",
  ];

  return (
    <section className="rounded-xl border border-border bg-card p-5 mb-8">
      <h3 className="text-lg font-semibold text-primary-light mb-2">{title}</h3>
      <p className="text-sm text-text-muted mb-4">{explanation}</p>

      {/* Preset buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {presets.map((p, i) => (
          <button
            key={i}
            onClick={() => applyPreset(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedPreset === i
                ? "bg-primary text-white"
                : "bg-surface border border-border text-text-muted hover:bg-card"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">
        {/* Preview */}
        <div>
          <label className="flex items-center gap-2 text-sm text-text-muted mb-2">
            Ancho:
            <input
              type="range"
              min={300}
              max={900}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="accent-primary w-32"
            />
            <span className="text-xs font-mono">{width}px</span>
          </label>
          <div className="rounded-lg border border-border/50 bg-surface/50 p-3 overflow-auto">
            <div
              style={{ width: `${width}px`, maxWidth: "100%" }}
              className="mx-auto transition-all duration-300"
            >
              <style>{`.grid-demo-container { display: grid; gap: 8px; min-height: 200px; ${css} }`}</style>
              {specialItems ? (
                <div className="grid-demo-container">
                  {specialItems}
                </div>
              ) : (
                <div className="grid-demo-container">
                  {Array.from({ length: itemCount }, (_, i) => (
                    <div
                      key={i}
                      className={`${COLORS[i % COLORS.length]} rounded-lg flex items-center justify-center text-white font-bold text-sm p-3 min-h-[60px]`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CSS editor */}
        <div className="rounded-xl bg-[#020617] p-4 border border-gray-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-wider text-gray-400">CSS</label>
            <button
              onClick={() => { setCss(defaultCss); setSelectedPreset(0); }}
              className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            >
              Reset
            </button>
          </div>
          <textarea
            value={css}
            onChange={(e) => { setCss(e.target.value); setSelectedPreset(-1); }}
            className="w-full min-h-[200px] bg-[#020617] rounded-lg border border-gray-800 p-3 text-sm font-mono text-gray-200 resize-y focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            spellCheck={false}
          />
        </div>
      </div>

      {children}
    </section>
  );
}

/* ─── Grid template areas preview ─── */
function AreasPreview({ css }) {
  return (
    <>
      <style>{`.grid-areas-demo { display: grid; gap: 8px; min-height: 250px; ${css} }`}</style>
      <div className="grid-areas-demo">
        <div style={{ gridArea: "header" }} className="bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold p-3">Header</div>
        <div style={{ gridArea: "sidebar" }} className="bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold p-3">Sidebar</div>
        <div style={{ gridArea: "content" }} className="bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold p-3">Content</div>
        <div style={{ gridArea: "footer" }} className="bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold p-3">Footer</div>
      </div>
    </>
  );
}

function AreasSection() {
  const [css, setCss] = useState(AREAS_PRESETS[0].code);
  const [width, setWidth] = useState(600);
  const [selectedPreset, setSelectedPreset] = useState(0);

  return (
    <section className="rounded-xl border border-border bg-card p-5 mb-8">
      <h3 className="text-lg font-semibold text-primary-light mb-2">Grid template areas</h3>
      <p className="text-sm text-text-muted mb-4">
        Asigna nombres a las áreas del grid para definir el layout de forma visual e intuitiva.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {AREAS_PRESETS.map((p, i) => (
          <button
            key={i}
            onClick={() => { setCss(p.code); setSelectedPreset(i); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedPreset === i
                ? "bg-primary text-white"
                : "bg-surface border border-border text-text-muted hover:bg-card"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">
        <div>
          <label className="flex items-center gap-2 text-sm text-text-muted mb-2">
            Ancho:
            <input type="range" min={300} max={900} value={width} onChange={(e) => setWidth(Number(e.target.value))} className="accent-primary w-32" />
            <span className="text-xs font-mono">{width}px</span>
          </label>
          <div className="rounded-lg border border-border/50 bg-surface/50 p-3 overflow-auto">
            <div style={{ width: `${width}px`, maxWidth: "100%" }} className="mx-auto transition-all duration-300">
              <AreasPreview css={css} />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#020617] p-4 border border-gray-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-wider text-gray-400">CSS</label>
            <button onClick={() => { setCss(AREAS_PRESETS[0].code); setSelectedPreset(0); }} className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors">Reset</button>
          </div>
          <textarea
            value={css}
            onChange={(e) => { setCss(e.target.value); setSelectedPreset(-1); }}
            className="w-full min-h-[200px] bg-[#020617] rounded-lg border border-gray-800 p-3 text-sm font-mono text-gray-200 resize-y focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            spellCheck={false}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Grid vs Flexbox comparison ─── */
function GridVsFlexSection() {
  const [mode, setMode] = useState("grid");

  const gridCode = `display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 12px;`;
  const flexCode = `display: flex;\nflex-wrap: wrap;\ngap: 12px;`;

  const COLORS = ["bg-blue-500", "bg-emerald-500", "bg-purple-500", "bg-amber-500", "bg-rose-500", "bg-teal-500"];

  return (
    <section className="rounded-xl border border-border bg-card p-5 mb-8">
      <h3 className="text-lg font-semibold text-primary-light mb-2">Grid vs Flexbox</h3>
      <p className="text-sm text-text-muted mb-4">
        Compara cómo se comportan los mismos elementos organizados con Grid vs Flexbox.
      </p>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode("grid")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            mode === "grid" ? "bg-primary text-white" : "bg-surface border border-border text-text-muted hover:bg-card"
          }`}
        >
          CSS Grid
        </button>
        <button
          onClick={() => setMode("flex")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            mode === "flex" ? "bg-primary text-white" : "bg-surface border border-border text-text-muted hover:bg-card"
          }`}
        >
          Flexbox
        </button>
        <button
          onClick={() => setMode("both")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            mode === "both" ? "bg-primary text-white" : "bg-surface border border-border text-text-muted hover:bg-card"
          }`}
        >
          Ambos
        </button>
      </div>

      <div className={`grid ${mode === "both" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-4`}>
        {(mode === "grid" || mode === "both") && (
          <div>
            <p className="text-xs font-semibold text-primary-light mb-2 uppercase tracking-wider">Grid</p>
            <div className="rounded-lg border border-border/50 bg-surface/50 p-3">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {COLORS.map((c, i) => (
                  <div key={i} className={`${c} rounded-lg flex items-center justify-center text-white font-bold text-sm p-4 min-h-[60px]`}>{i + 1}</div>
                ))}
              </div>
            </div>
            <CodeBlock language="css">{gridCode}</CodeBlock>
          </div>
        )}

        {(mode === "flex" || mode === "both") && (
          <div>
            <p className="text-xs font-semibold text-accent-light mb-2 uppercase tracking-wider">Flexbox</p>
            <div className="rounded-lg border border-border/50 bg-surface/50 p-3">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {COLORS.map((c, i) => (
                  <div key={i} className={`${c} rounded-lg flex items-center justify-center text-white font-bold text-sm p-4 min-h-[60px] flex-1`} style={{ minWidth: "100px" }}>{i + 1}</div>
                ))}
              </div>
            </div>
            <CodeBlock language="css">{flexCode}</CodeBlock>
          </div>
        )}
      </div>

      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        <div className="rounded-lg bg-surface p-3 border border-border">
          <h4 className="text-xs font-bold text-primary-light mb-1">Grid — bidimensional</h4>
          <ul className="text-xs text-text-muted space-y-0.5">
            <li>• El contenedor define filas Y columnas.</li>
            <li>• Los ítems se colocan en celdas exactas.</li>
            <li>• Ideal para layouts de página completa.</li>
          </ul>
        </div>
        <div className="rounded-lg bg-surface p-3 border border-border">
          <h4 className="text-xs font-bold text-accent-light mb-1">Flexbox — unidimensional</h4>
          <ul className="text-xs text-text-muted space-y-0.5">
            <li>• Trabaja en una fila O una columna a la vez.</li>
            <li>• Los ítems dictan su tamaño.</li>
            <li>• Ideal para navbars, cards, centering.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ─── Main component ─── */
export default function GridPlayground() {
  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-5 mb-6">
        <h2 className="text-xl font-bold text-primary-light mb-2">
          CSS Grid — Playground interactivo
        </h2>
        <p className="text-sm text-text-muted">
          Explora las propiedades de CSS Grid con controles interactivos. Selecciona presets
          o edita el CSS directamente para ver los cambios en tiempo real.
        </p>
      </div>

      <GridSection
        title="1. Grid template columns"
        explanation="Define cuántas columnas tiene el grid y su tamaño."
        presets={COLUMNS_PRESETS}
        defaultCss={COLUMNS_PRESETS[0].code}
      />

      <GridSection
        title="2. Grid template rows"
        explanation="Define la altura de las filas del grid."
        presets={ROWS_PRESETS}
        defaultCss={ROWS_PRESETS[0].code}
      />

      <AreasSection />

      <GridSection
        title="4. Posicionamiento de ítems"
        explanation="Controla cuántas celdas ocupa un ítem con grid-column y grid-row."
        presets={ITEM_POS_PRESETS}
        defaultCss={ITEM_POS_PRESETS[0].code}
        specialItems={
          <>
            <div className="bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm p-3 min-h-[60px]" style={{ gridColumn: "span 2" }}>1 (span 2)</div>
            <div className="bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-sm p-3 min-h-[60px]">2</div>
            <div className="bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm p-3 min-h-[60px]">3</div>
            <div className="bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-sm p-3 min-h-[60px]">4</div>
            <div className="bg-rose-500 rounded-lg flex items-center justify-center text-white font-bold text-sm p-3 min-h-[60px]">5</div>
          </>
        }
      />

      <GridSection
        title="5. Alineación en Grid"
        explanation="Controla cómo se alinean los ítems dentro de sus celdas y el grid dentro del contenedor."
        presets={ALIGN_PRESETS}
        defaultCss={ALIGN_PRESETS[0].code}
      />

      <GridVsFlexSection />
    </div>
  );
}
