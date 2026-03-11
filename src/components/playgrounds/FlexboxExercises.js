"use client";
import { useState } from "react";

/* ─── Ejercicios Flexbox  ─── */
/* Reproduces the flexbox-demo playground from tema-3 as native React */

function CssEditorSection({ title, subtitle, description, previewContent, defaultCss, previewMinHeight = 300 }) {
  const [css, setCss] = useState(defaultCss);

  return (
    <section className="rounded-xl border border-border bg-card p-5 mb-8">
      <div className="mb-4 border-b border-border pb-3">
        <p className="text-xs uppercase tracking-wider text-text-muted">{subtitle}</p>
        <h3 className="text-lg font-semibold text-primary-light">{title}</h3>
        <p className="text-sm text-text-muted mt-1">{description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5">
        {/* Preview */}
        <div
          className="rounded-xl border border-border bg-surface-lighter p-5 overflow-auto resize-x"
          style={{ minHeight: previewMinHeight }}
        >
          <style>{css}</style>
          {previewContent}
        </div>

        {/* Editor */}
        <div className="rounded-xl bg-[#020617] p-4 border border-gray-800 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-wider text-gray-400">
              CSS
            </label>
            <button
              onClick={() => setCss(defaultCss)}
              className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            >
              Reset
            </button>
          </div>
          <textarea
            value={css}
            onChange={(e) => setCss(e.target.value)}
            className="w-full min-h-[280px] bg-[#020617] rounded-lg border border-gray-800 p-3 text-sm font-mono text-gray-200 resize-y focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            spellCheck={false}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Header demo ─── */
function HeaderPreview() {
  return (
    <div className="header-demo" style={{
      background: "linear-gradient(135deg, #0f172a, #111827)",
      color: "#e5e7eb",
      borderRadius: "12px",
      padding: "12px 14px",
    }}>
      <div className="header-brand">
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: "conic-gradient(from 160deg,#22c55e,#22d3ee,#6366f1,#22c55e)",
          marginBottom: 4,
        }} />
        <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>Flexbox Academy</div>
        <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>Aprende a maquetar interfaces modernas</div>
      </div>
      <ul className="header-nav" style={{ listStyle: "none", padding: 0, margin: "10px 0 0" }}>
        {["Inicio", "Cursos", "Blog", "Contacto"].map((t) => (
          <li key={t} style={{ display: "inline-block", marginRight: 8, marginBottom: 4 }}>
            <a href="#" style={{
              padding: "6px 12px", borderRadius: 999, fontSize: "0.85rem",
              background: "rgba(15,23,42,0.8)", border: "1px solid rgba(148,163,184,0.6)", color: "#e5e7eb",
              textDecoration: "none",
            }}>{t}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Cards demo ─── */
function CardsPreview() {
  const cards = [
    { title: "Flexbox desde cero", level: "Nivel básico · 8 lecciones", desc: "Entiende qué es un contenedor flexible, un ítem y conceptos como eje principal y eje cruzado.", dur: "3h", img: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { title: "Layouts responsive", level: "Intermedio · 12 lecciones", desc: "Combina Flexbox con media queries para que tus diseños funcionen en cualquier dispositivo.", dur: "5h", img: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { title: "Componentes reutilizables", level: "Avanzado · 10 lecciones", desc: "Diseña tarjetas, menús y formularios adaptables y reutilizables en distintos layouts.", dur: "4h", img: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800" },
  ];

  return (
    <div className="cards-demo" style={{ margin: -4 }}>
      {cards.map((c) => (
        <article key={c.title} className="course-card" style={{
          background: "#1c1c2e", borderRadius: 14, border: "1px solid #2a2a40",
          margin: 4, marginBottom: 12, overflow: "hidden", display: "inline-block",
          verticalAlign: "top", width: "100%", boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
        }}>
          <div style={{ height: 150, overflow: "hidden" }}>
            <img src={c.img} alt={c.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div style={{ padding: 14 }}>
            <h4 style={{ fontWeight: 600, fontSize: "1rem", marginBottom: 4, color: "#f1f1f8" }}>{c.title}</h4>
            <p style={{ fontSize: "0.78rem", color: "#9494b0", marginBottom: 6 }}>{c.level}</p>
            <p style={{ fontSize: "0.9rem", color: "#b0b0c8", marginBottom: 6 }}>{c.desc}</p>
            <div className="course-card-footer" style={{
              marginTop: 6, paddingTop: 6, borderTop: "1px dashed #2a2a40",
            }}>
              <span style={{ display: "block", marginBottom: 4, fontSize: "0.83rem", color: "#9494b0" }}>Duración: {c.dur}</span>
              <button style={{
                borderRadius: 999, border: "none", padding: "6px 14px", fontSize: "0.85rem",
                cursor: "pointer", fontWeight: 500, background: "linear-gradient(135deg,#2563eb,#1d4ed8)", color: "#fff",
              }}>Ver más</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ─── Form demo ─── */
function FormPreview() {
  return (
    <div className="form-demo" style={{
      background: "#1c1c2e", borderRadius: 14, padding: 14, border: "1px solid #2a2a40",
    }}>
      <form>
        {[
          { id: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre" },
          { id: "email", label: "Correo electrónico", type: "email", placeholder: "nombre@ejemplo.com" },
        ].map((f) => (
          <div key={f.id} className="form-field" style={{ marginBottom: 12 }}>
            <label style={{ display: "block", marginBottom: 4, fontSize: "0.85rem", color: "#b0b0c8" }}>{f.label}</label>
            <input type={f.type} placeholder={f.placeholder} style={{
              width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #2a2a40",
              fontSize: "inherit", background: "#131320", color: "#f1f1f8",
            }} />
          </div>
        ))}
        <div className="form-field" style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 4, fontSize: "0.85rem", color: "#b0b0c8" }}>Tipo de consulta</label>
          <select style={{
            width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #2a2a40",
            fontSize: "inherit", background: "#131320", color: "#f1f1f8",
          }}>
            <option>Soporte técnico</option>
            <option>Dudas sobre los cursos</option>
            <option>Información general</option>
          </select>
        </div>
        <div className="form-field" style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 4, fontSize: "0.85rem", color: "#b0b0c8" }}>Mensaje</label>
          <textarea placeholder="Escribe tu mensaje..." style={{
            width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #2a2a40",
            fontSize: "inherit", background: "#131320", color: "#f1f1f8", minHeight: 90, resize: "vertical",
          }} />
        </div>
        <div className="form-actions" style={{ marginTop: 8 }}>
          <button type="button" style={{
            borderRadius: 999, border: "none", padding: "6px 14px", fontSize: "0.85rem",
            cursor: "pointer", fontWeight: 500, background: "#2a2a40", color: "#f1f1f8", marginRight: 8,
          }}>Cancelar</button>
          <button type="button" style={{
            borderRadius: 999, border: "none", padding: "6px 14px", fontSize: "0.85rem",
            cursor: "pointer", fontWeight: 500, background: "linear-gradient(135deg,#2563eb,#1d4ed8)", color: "#fff",
          }}>Enviar</button>
        </div>
      </form>
    </div>
  );
}

/* ─── Main component ─── */
export default function FlexboxExercises() {
  return (
    <div>
      <div className="rounded-xl border border-border bg-card p-5 mb-6">
        <h2 className="text-xl font-bold text-primary-light mb-2">
          Ejercicios Flexbox por secciones
        </h2>
        <p className="text-sm text-text-muted">
          Cada bloque tiene una vista a la izquierda y una cajetilla de CSS a la
          derecha. Escribe CSS con propiedades flexbox para reorganizar cada
          sección.
        </p>
      </div>

      <CssEditorSection
        subtitle="Ejercicio 1"
        title="Cabecera con logo y menú"
        description="Maqueta el logo y el menú con Flexbox (fila, alineaciones, espacios…)."
        previewContent={<HeaderPreview />}
        defaultCss={`.header-demo {\n\n}\n\n.header-brand {\n\n}\n\n.header-nav {\n\n}\n\n.header-nav li {\n\n}\n\n.header-nav a {\n\n}`}
      />

      <CssEditorSection
        subtitle="Ejercicio 2"
        title="Tarjetas de cursos"
        description="Crea una rejilla flexible con Flexbox a partir de estas tarjetas."
        previewContent={<CardsPreview />}
        defaultCss={`.cards-demo {\n\n}\n\n.course-card {\n\n}\n\n.course-card-footer {\n\n}`}
      />

      <CssEditorSection
        subtitle="Ejercicio 3"
        title="Formulario de contacto"
        description="Organiza los campos con Flexbox (dos columnas, mensaje a ancho completo, botones alineados, etc.)."
        previewContent={<FormPreview />}
        defaultCss={`.form-demo form {\n\n}\n\n.form-field {\n\n}\n\n.form-actions {\n\n}`}
      />
    </div>
  );
}
