"use client";
import { useState } from "react";
import CodeBlock from "@/components/CodeBlock";

/* ─── Datos de cada propiedad ─── */
const SECTIONS = [
  {
    id: "flex-direction",
    title: "flex-direction",
    explanation:
      "Define la dirección del eje principal. Los ítems se colocan a lo largo de ese eje.",
    values: [
      { v: "row", label: "row (por defecto): izquierda → derecha." },
      { v: "row-reverse", label: "row-reverse: derecha → izquierda." },
      { v: "column", label: "column: arriba → abajo." },
      { v: "column-reverse", label: "column-reverse: abajo → arriba." },
    ],
    prop: "flexDirection",
    defaultVal: "row",
    items: ["A", "B", "C"],
    code: `.contenedor {\n  display: flex;\n  flex-direction: row; /* row | row-reverse | column | column-reverse */\n}`,
  },
  {
    id: "flex-wrap",
    title: "flex-wrap",
    explanation:
      "Controla si los ítems saltan a una nueva línea cuando no caben en el contenedor.",
    values: [
      { v: "nowrap", label: "nowrap (por defecto): todos en una línea, se encogen." },
      { v: "wrap", label: "wrap: bajan a una nueva línea." },
      { v: "wrap-reverse", label: "wrap-reverse: suben a una nueva línea." },
    ],
    prop: "flexWrap",
    defaultVal: "nowrap",
    items: ["A", "B", "C", "D", "E"],
    code: `.contenedor {\n  display: flex;\n  flex-wrap: nowrap; /* nowrap | wrap | wrap-reverse */\n}`,
  },
  {
    id: "flex-flow",
    title: "flex-flow",
    explanation:
      "Abreviatura de flex-direction + flex-wrap en una sola propiedad.",
    values: [
      { v: "row nowrap", label: "row nowrap: fila en una sola línea." },
      { v: "row wrap", label: "row wrap: fila con salto a nuevas líneas hacia abajo." },
      { v: "column nowrap", label: "column nowrap: columna en una sola línea vertical." },
      { v: "column wrap", label: "column wrap: columna donde las filas se apilan." },
    ],
    prop: "flexFlow",
    defaultVal: "row nowrap",
    items: ["1", "2", "3", "4", "5"],
    code: `.contenedor {\n  display: flex;\n  flex-flow: row nowrap; /* <direction> <wrap> */\n}`,
  },
  {
    id: "justify-content",
    title: "justify-content",
    explanation:
      "Alinea y distribuye los ítems a lo largo del eje principal.",
    values: [
      { v: "flex-start", label: "flex-start (por defecto): ítems al inicio del eje." },
      { v: "center", label: "center: ítems centrados." },
      { v: "flex-end", label: "flex-end: ítems al final del eje." },
      { v: "space-between", label: "space-between: primer ítem al inicio, último al final, espacio igual entre los demás." },
      { v: "space-around", label: "space-around: espacio alrededor de cada ítem; los bordes exteriores la mitad." },
      { v: "space-evenly", label: "space-evenly: todos los espacios iguales." },
    ],
    prop: "justifyContent",
    defaultVal: "flex-start",
    items: ["A", "B", "C"],
    code: `.contenedor {\n  display: flex;\n  justify-content: flex-start;\n  /* flex-start | center | flex-end\n     space-between | space-around | space-evenly */\n}`,
  },
  {
    id: "align-items",
    title: "align-items",
    explanation:
      "Alinea los ítems en el eje cruzado (perpendicular al principal).",
    values: [
      { v: "stretch", label: "stretch (por defecto): los ítems se estiran para rellenar el eje cruzado." },
      { v: "flex-start", label: "flex-start: ítems pegados al inicio del eje cruzado." },
      { v: "center", label: "center: ítems centrados en el eje cruzado." },
      { v: "flex-end", label: "flex-end: ítems pegados al final del eje cruzado." },
      { v: "baseline", label: "baseline: alineados según la línea base del texto." },
    ],
    prop: "alignItems",
    defaultVal: "stretch",
    items: null, // special items
    tall: true,
    code: `.contenedor {\n  display: flex;\n  align-items: center;\n  /* stretch | flex-start | center | flex-end | baseline */\n}`,
  },
  {
    id: "align-content",
    title: "align-content",
    explanation:
      "Alinea el conjunto de filas/columnas cuando hay varias líneas (requiere flex-wrap).",
    values: [
      { v: "stretch", label: "stretch (por defecto): las líneas se expanden para rellenar el eje cruzado." },
      { v: "flex-start", label: "flex-start: líneas agrupadas al inicio." },
      { v: "center", label: "center: líneas centradas." },
      { v: "flex-end", label: "flex-end: líneas al final." },
      { v: "space-between", label: "space-between: espacio solo entre líneas." },
      { v: "space-around", label: "space-around: espacio alrededor de cada línea." },
      { v: "space-evenly", label: "space-evenly: espacios iguales entre líneas y bordes." },
    ],
    prop: "alignContent",
    defaultVal: "stretch",
    items: ["1", "2", "3", "4", "5", "6"],
    multiline: true,
    code: `.contenedor {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: space-around;\n}`,
  },
];

function DemoItem({ children, tall, small }) {
  const base =
    "flex items-center justify-center font-bold text-white rounded-lg text-sm select-none transition-all duration-300";
  const size = tall
    ? "px-5 py-6"
    : small
    ? "px-4 py-2"
    : "px-5 py-4";
  return (
    <div className={`${base} ${size} bg-blue-500`}>{children}</div>
  );
}

function PlaygroundSection({ section }) {
  const [value, setValue] = useState(section.defaultVal);
  const [width, setWidth] = useState(320);

  const containerStyle = {
    display: "flex",
    [section.prop]: value,
    width: `${width}px`,
    maxWidth: "100%",
    minHeight: section.tall ? "180px" : section.multiline ? "200px" : "auto",
    gap: "8px",
    padding: "12px",
    ...(section.multiline ? { flexWrap: "wrap" } : {}),
  };

  const renderItems = () => {
    if (section.id === "align-items") {
      return (
        <>
          <DemoItem tall>Alto</DemoItem>
          <DemoItem>Medio</DemoItem>
          <DemoItem small>Peque</DemoItem>
        </>
      );
    }
    return (section.items || []).map((item, i) => (
      <DemoItem key={i}>{item}</DemoItem>
    ));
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
          {section.values.map((v) => (
            <li key={v.v} className="text-sm text-text-muted">
              <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded text-xs">
                {v.v}
              </code>{" "}
              — {v.label.split(":").slice(1).join(":").trim() || v.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4 mb-3">
        <label className="flex items-center gap-2 text-sm text-text-muted">
          <span className="font-mono text-xs text-primary-light">
            {section.title}:
          </span>
          <select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-1.5 text-sm text-text-muted focus:outline-none focus:border-primary"
          >
            {section.values.map((v) => (
              <option key={v.v} value={v.v}>
                {v.v}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm text-text-muted">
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
      </div>

      {/* Demo box */}
      <div className="rounded-lg border border-border/50 bg-surface/50 p-3 mb-4 overflow-auto">
        <div
          style={containerStyle}
          className="rounded-lg border-2 border-dashed border-primary/30 bg-surface transition-all duration-300"
        >
          {renderItems()}
        </div>
      </div>

      {/* Code */}
      <CodeBlock language="css">{section.code}</CodeBlock>
    </section>
  );
}

export default function FlexContainerPlayground() {
  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-5 mb-6">
        <h2 className="text-xl font-bold text-primary-light mb-2">
          Propiedades del contenedor Flexbox
        </h2>
        <p className="text-sm text-text-muted">
          Modifica cada propiedad con los selectores interactivos y observa
          cómo cambia la distribución de los ítems dentro del contenedor
          flexible.
        </p>
      </div>

      {SECTIONS.map((s) => (
        <PlaygroundSection key={s.id} section={s} />
      ))}
    </div>
  );
}
