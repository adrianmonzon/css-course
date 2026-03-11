"use client";
import { useState } from "react";
import CodeBlock from "@/components/CodeBlock";

/* ─── Datos de cada propiedad de ítem ─── */
const SECTIONS = [
  {
    id: "order",
    title: "order",
    explanation:
      "Cambia el orden visual de un ítem dentro del contenedor, sin alterar el orden real en el HTML.",
    values: [
      { v: "0", label: "0 (por defecto): posición original." },
      { v: "positivo", label: "Números mayores: aparecen más tarde." },
      { v: "negativo", label: "Números menores: aparecen antes." },
    ],
    controlType: "select",
    options: [
      { value: "0", label: "order: 0" },
      { value: "1", label: "order: 1" },
      { value: "2", label: "order: 2" },
      { value: "3", label: "order: 3" },
    ],
    prop: "order",
    defaults: ["0", "0", "0"],
    code: `.item { order: 0; }\n.item-primero { order: -1; }`,
  },
  {
    id: "flex-grow",
    title: "flex-grow",
    explanation:
      "Determina cuánto crece un ítem cuando hay espacio sobrante en el contenedor.",
    values: [
      { v: "0", label: "0: no crece (valor por defecto)." },
      { v: "1+", label: "1 o más: crece proporcionalmente." },
    ],
    controlType: "range",
    min: 0,
    max: 3,
    step: 1,
    prop: "flexGrow",
    defaults: ["0", "1", "2"],
    code: `.item { flex-grow: 0; }\n.item-crece { flex-grow: 2; }`,
  },
  {
    id: "flex-shrink",
    title: "flex-shrink",
    explanation:
      "Indica cuánto puede encogerse un ítem cuando no cabe el contenido.",
    values: [
      { v: "1", label: "1 (por defecto): el ítem se encoge." },
      { v: "0", label: "0: NO se encoge (ideal para ítems importantes)." },
      { v: "2+", label: "2 o más: se encoge aún más que los demás." },
    ],
    controlType: "select",
    options: [
      { value: "1", label: "shrink: 1" },
      { value: "0", label: "shrink: 0" },
      { value: "2", label: "shrink: 2" },
    ],
    prop: "flexShrink",
    defaults: ["1", "1", "1"],
    code: `.item { flex-shrink: 1; }\n.item-fijo { flex-shrink: 0; }`,
  },
  {
    id: "flex-basis",
    title: "flex-basis",
    explanation:
      "Define el tamaño base de un ítem antes de que el espacio sobrante se reparta con grow/shrink.",
    values: [
      { v: "auto", label: "auto (por defecto): usa el width/height del ítem." },
      { v: "0", label: "0: ignora el contenido, reparte desde cero." },
      { v: "longitud", label: "100px, 30%, etc: tamaño fijo como base." },
    ],
    controlType: "select",
    options: [
      { value: "auto", label: "auto" },
      { value: "0", label: "0" },
      { value: "80px", label: "80px" },
      { value: "120px", label: "120px" },
      { value: "50%", label: "50%" },
    ],
    prop: "flexBasis",
    defaults: ["auto", "auto", "auto"],
    code: `.item { flex-basis: auto; }\n.item-ancho { flex-basis: 200px; }`,
  },
  {
    id: "flex",
    title: "flex (shorthand)",
    explanation:
      "Atajo para flex-grow, flex-shrink y flex-basis en una sola propiedad.",
    values: [
      { v: "0 1 auto", label: "0 1 auto (por defecto): no crece, se encoge, base auto." },
      { v: "1", label: "1 (= 1 1 0%): crece, se encoge, base cero." },
      { v: "none", label: "none (= 0 0 auto): rígido." },
    ],
    controlType: "select",
    options: [
      { value: "0 1 auto", label: "0 1 auto (default)" },
      { value: "1", label: "1 (grow)" },
      { value: "2", label: "2 (más grow)" },
      { value: "none", label: "none (rígido)" },
      { value: "1 0 200px", label: "1 0 200px" },
    ],
    prop: "flex",
    defaults: ["0 1 auto", "0 1 auto", "0 1 auto"],
    code: `.item { flex: 0 1 auto; }   /* default */\n.item { flex: 1; }           /* = 1 1 0% */\n.item { flex: none; }        /* = 0 0 auto */`,
  },
  {
    id: "align-self",
    title: "align-self",
    explanation:
      "Sobreescribe el align-items del contenedor para un ítem concreto.",
    values: [
      { v: "auto", label: "auto (por defecto): hereda del contenedor." },
      { v: "flex-start", label: "flex-start: inicio del eje cruzado." },
      { v: "center", label: "center: centro del eje cruzado." },
      { v: "flex-end", label: "flex-end: final del eje cruzado." },
      { v: "stretch", label: "stretch: se estira." },
    ],
    controlType: "select",
    options: [
      { value: "auto", label: "auto" },
      { value: "flex-start", label: "flex-start" },
      { value: "center", label: "center" },
      { value: "flex-end", label: "flex-end" },
      { value: "stretch", label: "stretch" },
    ],
    prop: "alignSelf",
    defaults: ["auto", "auto", "auto"],
    tallContainer: true,
    code: `.contenedor { align-items: flex-start; }\n.item-especial { align-self: flex-end; }`,
  },
];

const COLORS = ["bg-blue-500", "bg-emerald-500", "bg-amber-500"];

function ItemPlaygroundSection({ section }) {
  const [itemValues, setItemValues] = useState([...section.defaults]);
  const [width, setWidth] = useState(400);

  const updateItem = (index, val) => {
    setItemValues((prev) => {
      const next = [...prev];
      next[index] = val;
      return next;
    });
  };

  const containerStyle = {
    display: "flex",
    width: `${width}px`,
    maxWidth: "100%",
    minHeight: section.tallContainer ? "180px" : "auto",
    gap: "8px",
    padding: "12px",
  };

  const getItemStyle = (index) => {
    const style = {};
    const val = itemValues[index];
    if (section.prop === "flex") {
      style.flex = val;
    } else {
      style[section.prop] = val;
    }
    return style;
  };

  return (
    <section className="rounded-xl border border-border bg-card p-5 mb-6">
      <h3 className="text-lg font-semibold text-primary-light mb-2">
        <code className="text-accent-light">{section.title}</code>
      </h3>
      <p className="text-sm text-text-muted mb-3">{section.explanation}</p>

      {/* Values list */}
      <div className="mb-4 rounded-lg bg-surface p-3">
        <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
          Valores:
        </p>
        <ul className="space-y-1">
          {section.values.map((v, i) => (
            <li key={i} className="text-sm text-text-muted">
              <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded text-xs">
                {v.v}
              </code>{" "}
              — {v.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Per-item controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2"
          >
            <span
              className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white ${COLORS[i]}`}
            >
              {i + 1}
            </span>

            {section.controlType === "select" ? (
              <select
                value={itemValues[i]}
                onChange={(e) => updateItem(i, e.target.value)}
                className="flex-1 bg-card border border-border rounded px-2 py-1 text-sm text-text-muted focus:outline-none focus:border-primary"
              >
                {section.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="range"
                  min={section.min}
                  max={section.max}
                  step={section.step}
                  value={itemValues[i]}
                  onChange={(e) => updateItem(i, e.target.value)}
                  className="flex-1 accent-primary"
                />
                <span className="text-xs font-mono text-accent-light w-4 text-center">
                  {itemValues[i]}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Width slider */}
      <label className="flex items-center gap-2 text-sm text-text-muted mb-3">
        Ancho:
        <input
          type="range"
          min={160}
          max={600}
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          className="accent-primary w-32"
        />
        <span className="text-xs font-mono w-12">{width}px</span>
      </label>

      {/* Demo box */}
      <div className="rounded-lg border border-border/50 bg-surface/50 p-3 mb-4 overflow-auto">
        <div
          style={containerStyle}
          className="rounded-lg border-2 border-dashed border-primary/30 bg-surface transition-all duration-300"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={getItemStyle(i)}
              className={`flex items-center justify-center font-bold text-white rounded-lg text-sm select-none px-6 py-4 ${COLORS[i]} transition-all duration-300`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Code */}
      <CodeBlock language="css">{section.code}</CodeBlock>
    </section>
  );
}

export default function FlexItemPlayground() {
  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-5 mb-6">
        <h2 className="text-xl font-bold text-primary-light mb-2">
          Propiedades del ítem Flexbox
        </h2>
        <p className="text-sm text-text-muted">
          Modifica las propiedades de cada ítem individual y observa cómo
          cambia su comportamiento dentro del contenedor flexible.
        </p>
      </div>

      {SECTIONS.map((s) => (
        <ItemPlaygroundSection key={s.id} section={s} />
      ))}
    </div>
  );
}
