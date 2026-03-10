"use client";
import { useState } from "react";

/* ─── Simulador de breakpoints con Grid ─── */
/* Reproduces the tema-5 media-queries-grid playground */

const PRODUCTS = [
  { name: "Yoga Mat Pro", price: "€39", color: "bg-emerald-600" },
  { name: "Mancuernas 10kg", price: "€49", color: "bg-blue-600" },
  { name: "Banda elástica", price: "€15", color: "bg-purple-600" },
  { name: "Esterilla fitness", price: "€25", color: "bg-amber-600" },
  { name: "Cuerda de saltar", price: "€12", color: "bg-rose-600" },
  { name: "Rodillo foam", price: "€22", color: "bg-teal-600" },
];

function ProductCard({ product }) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className={`h-28 ${product.color} flex items-center justify-center`}>
        <span className="text-white text-3xl">🏋️</span>
      </div>
      <div className="p-3">
        <h4 className="text-sm font-semibold text-text-muted">{product.name}</h4>
        <p className="text-lg font-bold text-accent-light">{product.price}</p>
      </div>
    </div>
  );
}

function DashboardSection({ width }) {
  const size = width < 800 ? "small" : "large";
  const gridCols = size === "small" ? "grid-cols-1" : "grid-cols-[200px_1fr]";

  return (
    <div style={{ width: `${width}px`, maxWidth: "100%" }} className="mx-auto transition-all duration-300">
      <div className={`grid ${gridCols} gap-3`}>
        {/* Sidebar */}
        <aside className="rounded-lg bg-surface border border-border p-3">
          <h4 className="text-sm font-bold text-primary-light mb-2">Menú</h4>
          <ul className="space-y-1">
            {["Dashboard", "Productos", "Clientes", "Ventas", "Config"].map((t) => (
              <li key={t} className="text-xs text-text-muted px-2 py-1 rounded hover:bg-card cursor-pointer">{t}</li>
            ))}
          </ul>
        </aside>

        {/* Content */}
        <main className="rounded-lg bg-surface border border-border p-3">
          <h4 className="text-sm font-bold text-primary-light mb-2">Contenido principal</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Ventas", value: "€12,450", bg: "bg-emerald-500/20" },
              { label: "Clientes", value: "1,234", bg: "bg-blue-500/20" },
              { label: "Pedidos", value: "567", bg: "bg-purple-500/20" },
              { label: "Productos", value: "89", bg: "bg-amber-500/20" },
            ].map((s) => (
              <div key={s.label} className={`rounded-lg ${s.bg} p-2 text-center`}>
                <p className="text-xs text-text-muted">{s.label}</p>
                <p className="text-sm font-bold text-primary-light">{s.value}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function BreakpointSimulator() {
  const [productsWidth, setProductsWidth] = useState(960);
  const [productsWithMQ, setProductsWithMQ] = useState(true);
  const [dashboardWidth, setDashboardWidth] = useState(960);
  const [dashboardWithMQ, setDashboardWithMQ] = useState(true);

  const getProductCols = () => {
    if (!productsWithMQ) return "grid-cols-1";
    if (productsWidth >= 960) return "grid-cols-3";
    if (productsWidth >= 640) return "grid-cols-2";
    return "grid-cols-1";
  };

  const sizeLabel = (w, bp1, bp2) => {
    if (w >= bp2) return "desktop";
    if (w >= bp1) return "tablet";
    return "mobile";
  };

  return (
    <div>
      {/* ── Section 1: Product grid ── */}
      <section className="rounded-xl border border-border bg-card p-5 mb-8">
        <h3 className="text-lg font-semibold text-primary-light mb-2">
          Grid de productos con Media Queries
        </h3>
        <p className="text-sm text-text-muted mb-4">
          Arrastra el slider para simular diferentes tamaños de viewport. Activa/desactiva
          las media queries para ver la diferencia.
        </p>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setProductsWithMQ(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                !productsWithMQ
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-text-muted hover:bg-card"
              }`}
            >
              Sin media queries
            </button>
            <button
              onClick={() => setProductsWithMQ(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                productsWithMQ
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-text-muted hover:bg-card"
              }`}
            >
              Con media queries
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm text-text-muted">
            Ancho:
            <input
              type="range"
              min={320}
              max={1200}
              value={productsWidth}
              onChange={(e) => setProductsWidth(Number(e.target.value))}
              className="accent-primary w-40"
            />
            <span className="text-xs font-mono w-16">{productsWidth}px</span>
            <span className="text-xs px-2 py-0.5 rounded bg-accent/20 text-accent-light font-medium">
              {sizeLabel(productsWidth, 640, 960)}
            </span>
          </label>
        </div>

        {/* Preview */}
        <div className="rounded-lg border border-border/50 bg-surface/50 p-4 overflow-auto">
          <div
            style={{ width: `${productsWidth}px`, maxWidth: "100%" }}
            className="mx-auto transition-all duration-300"
          >
            <div className={`grid ${getProductCols()} gap-3 transition-all duration-300`}>
              {PRODUCTS.map((p) => (
                <ProductCard key={p.name} product={p} />
              ))}
            </div>
          </div>
        </div>

        {/* Breakpoints info */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { label: "< 640px", desc: "1 columna", active: productsWidth < 640 },
            { label: "640–959px", desc: "2 columnas", active: productsWidth >= 640 && productsWidth < 960 },
            { label: "≥ 960px", desc: "3 columnas", active: productsWidth >= 960 },
          ].map((bp) => (
            <span
              key={bp.label}
              className={`text-xs px-2 py-1 rounded-lg border ${
                bp.active && productsWithMQ
                  ? "border-accent bg-accent/10 text-accent-light font-medium"
                  : "border-border text-text-muted"
              }`}
            >
              {bp.label}: {bp.desc}
            </span>
          ))}
        </div>
      </section>

      {/* ── Section 2: Dashboard layout ── */}
      <section className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-lg font-semibold text-primary-light mb-2">
          Dashboard con sidebar
        </h3>
        <p className="text-sm text-text-muted mb-4">
          Simula un layout tipo dashboard que cambia de sidebar lateral a apilado según el ancho disponible.
        </p>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setDashboardWithMQ(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                !dashboardWithMQ
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-text-muted hover:bg-card"
              }`}
            >
              Sin media queries
            </button>
            <button
              onClick={() => setDashboardWithMQ(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                dashboardWithMQ
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-text-muted hover:bg-card"
              }`}
            >
              Con media queries
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm text-text-muted">
            Ancho:
            <input
              type="range"
              min={320}
              max={1200}
              value={dashboardWidth}
              onChange={(e) => setDashboardWidth(Number(e.target.value))}
              className="accent-primary w-40"
            />
            <span className="text-xs font-mono w-16">{dashboardWidth}px</span>
            <span className="text-xs px-2 py-0.5 rounded bg-accent/20 text-accent-light font-medium">
              {dashboardWidth >= 800 ? "desktop" : "mobile"}
            </span>
          </label>
        </div>

        {/* Preview */}
        <div className="rounded-lg border border-border/50 bg-surface/50 p-4 overflow-auto">
          <DashboardSection width={dashboardWithMQ ? dashboardWidth : 320} />
        </div>
      </section>
    </div>
  );
}
