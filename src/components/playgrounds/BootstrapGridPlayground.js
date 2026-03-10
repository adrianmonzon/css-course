'use client';
import { useState } from 'react';

/* ── Bootstrap breakpoint logic ── */
const BP = [
  { key: 'xs', min: 0 },
  { key: 'sm', min: 576 },
  { key: 'md', min: 768 },
  { key: 'lg', min: 992 },
  { key: 'xl', min: 1200 },
  { key: 'xxl', min: 1400 },
];

function bpLabel(w) {
  if (w >= 1400) return 'xxl (≥1400)';
  if (w >= 1200) return 'xl (≥1200)';
  if (w >= 992) return 'lg (≥992)';
  if (w >= 768) return 'md (≥768)';
  if (w >= 576) return 'sm (≥576)';
  return 'xs (<576)';
}

function resolveSpan(resp, w) {
  let span = resp.xs ?? 12;
  for (const bp of BP) {
    if (w >= bp.min && resp[bp.key] != null) span = resp[bp.key];
  }
  return span;
}

/* ── 4 examples matching the original playground ── */
const COLORS = [
  'rgba(124,58,237,.20)', 'rgba(45,212,191,.20)', 'rgba(59,130,246,.20)',
  'rgba(236,72,153,.20)', 'rgba(245,158,11,.20)', 'rgba(244,63,94,.20)',
];
const BORDERS = [
  'rgba(124,58,237,.55)', 'rgba(45,212,191,.55)', 'rgba(59,130,246,.55)',
  'rgba(236,72,153,.55)', 'rgba(245,158,11,.55)', 'rgba(244,63,94,.55)',
];

const EXAMPLES = [
  {
    title: 'Ejemplo 1 — col-12 (100 %)',
    desc: 'col-12 = 12/12 → ocupa toda la fila.',
    items: [{ label: 'col-12', sub: 'Ocupa toda la fila', resp: { xs: 12 } }],
    classes: [
      { cls: 'container-fluid', ex: 'Contenedor a ancho completo (100 %).' },
      { cls: 'row', ex: 'Crea una fila del grid; dentro van las columnas.' },
      { cls: 'g-3', ex: 'Gutter (espacio) tamaño 3 entre columnas/filas.' },
      { cls: 'col-12', ex: 'Ocupa 12/12 → 100 % de la fila.' },
    ],
    code: `<div class="container-fluid py-3">
  <div class="row g-3">
    <div class="col-12">
      <div class="demoBox">col-12 — Ocupa toda la fila</div>
    </div>
  </div>
</div>`,
  },
  {
    title: 'Ejemplo 2 — col-6 + col-6 (50 % + 50 %)',
    desc: 'col-6 = 6/12 → 50 %. Dos mitades iguales.',
    items: [
      { label: 'col-6', sub: '50 %', resp: { xs: 6 } },
      { label: 'col-6', sub: '50 %', resp: { xs: 6 } },
    ],
    classes: [
      { cls: 'col-6', ex: '6/12 → 50 %. Dos col-6 llenan una fila.' },
    ],
    code: `<div class="container-fluid py-3">
  <div class="row g-3">
    <div class="col-6"><div class="demoBox">col-6 — 50 %</div></div>
    <div class="col-6"><div class="demoBox">col-6 — 50 %</div></div>
  </div>
</div>`,
  },
  {
    title: 'Ejemplo 3 — Responsive (1 → 3 columnas)',
    desc: 'col-12 col-md-4: en móvil 1 por fila; desde md (≥ 768 px) 3 por fila.',
    items: [
      { label: 'Producto A', sub: 'col-12 col-md-4', resp: { xs: 12, md: 4 } },
      { label: 'Producto B', sub: 'col-12 col-md-4', resp: { xs: 12, md: 4 } },
      { label: 'Producto C', sub: 'col-12 col-md-4', resp: { xs: 12, md: 4 } },
    ],
    classes: [
      { cls: 'col-12', ex: 'En xs (< 576): 12/12 → 1 por fila.' },
      { cls: 'col-md-4', ex: 'Desde md (≥ 768): 4/12 → 3 por fila.' },
    ],
    code: `<div class="container-fluid py-3">
  <div class="row g-3">
    <div class="col-12 col-md-4">Producto A</div>
    <div class="col-12 col-md-4">Producto B</div>
    <div class="col-12 col-md-4">Producto C</div>
  </div>
</div>`,
  },
  {
    title: 'Ejemplo 4 — E-commerce real (1 → 2 → 3 → 4 → 6 por fila)',
    desc: 'col-12 col-sm-6 col-md-4 col-lg-3 col-xxl-2',
    items: [
      { label: 'Auriculares',    price: '79,99 €', resp: { xs: 12, sm: 6, md: 4, lg: 3, xxl: 2 } },
      { label: 'Monitor 27″',   price: '189,90 €', resp: { xs: 12, sm: 6, md: 4, lg: 3, xxl: 2 } },
      { label: 'Teclado mecánico', price: '59,00 €', resp: { xs: 12, sm: 6, md: 4, lg: 3, xxl: 2 } },
      { label: 'Ratón gaming',  price: '29,95 €', resp: { xs: 12, sm: 6, md: 4, lg: 3, xxl: 2 } },
      { label: 'SSD 1 TB',      price: '74,90 €', resp: { xs: 12, sm: 6, md: 4, lg: 3, xxl: 2 } },
      { label: 'Hub USB-C',     price: '24,90 €', resp: { xs: 12, sm: 6, md: 4, lg: 3, xxl: 2 } },
    ],
    classes: [
      { cls: 'col-12',    ex: 'XS: 12/12 → 1 por fila.' },
      { cls: 'col-sm-6',  ex: 'SM (≥ 576): 6/12 → 2 por fila.' },
      { cls: 'col-md-4',  ex: 'MD (≥ 768): 4/12 → 3 por fila.' },
      { cls: 'col-lg-3',  ex: 'LG (≥ 992): 3/12 → 4 por fila.' },
      { cls: 'col-xxl-2', ex: 'XXL (≥ 1400): 2/12 → 6 por fila.' },
    ],
    code: `<div class="container-fluid py-3">
  <div class="row g-3">
    <div class="col-12 col-sm-6 col-md-4 col-lg-3 col-xxl-2">
      <div class="card h-100">
        <div class="card-body">
          <div class="fw-bold">Auriculares</div>
          <div class="text-muted small">Cancelación de ruido</div>
          <button class="btn btn-sm btn-primary">Ver</button>
        </div>
      </div>
    </div>
    <!-- ×6 productos -->
  </div>
</div>`,
  },
];

/* ── Components ── */

function GridExample({ example, width, showOverlay }) {
  const { title, desc, items, classes, code } = example;

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {/* Header with class explanations */}
      <div
        className="p-4 border-b border-border"
        style={{ background: 'linear-gradient(180deg, rgba(109,40,217,.06), transparent)' }}
      >
        <h3 className="font-semibold text-primary-light">{title}</h3>
        <p className="text-sm text-text-muted mt-1">{desc}</p>
        <div className="mt-3 space-y-1">
          {classes.map((c, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-xs font-mono shrink-0">
                {c.cls}
              </code>
              <span className="text-text-muted text-xs">{c.ex}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,320px]">
        {/* Demo area */}
        <div className="p-5 bg-card">
          <div
            className="mx-auto rounded-xl border-2 border-primary/20 bg-surface relative overflow-hidden"
            style={{ maxWidth: width }}
          >
            {/* Viewport indicator */}
            <div className="flex justify-between items-center px-4 py-2 border-b border-border bg-surface/80 backdrop-blur-sm sticky top-0 z-20">
              <span className="text-xs font-bold text-text-muted">
                Viewport: <span className="text-primary-light">{width}px</span> · {bpLabel(width)}
              </span>
            </div>

            {/* 12-column overlay */}
            {showOverlay && (
              <div className="absolute inset-0 z-10 pointer-events-none mt-8 px-3">
                <div className="h-full grid grid-cols-12 gap-1">
                  {Array.from({ length: 12 }, (_, i) => (
                    <div key={i} className="border border-dashed border-violet-400/30 bg-violet-400/10 rounded" />
                  ))}
                </div>
              </div>
            )}

            {/* Grid items */}
            <div className="grid grid-cols-12 gap-3 p-4 relative z-0">
              {items.map((item, i) => {
                const span = resolveSpan(item.resp, width);
                return (
                  <div
                    key={i}
                    style={{ gridColumn: `span ${span}` }}
                    className="transition-all duration-300"
                  >
                    <div
                      className="rounded-xl p-4 text-center min-h-[90px] flex flex-col items-center justify-center gap-1"
                      style={{ background: COLORS[i % COLORS.length], border: `2px solid ${BORDERS[i % BORDERS.length]}` }}
                    >
                      <div className="font-bold text-primary-light text-sm">{item.label}</div>
                      {item.sub && <div className="text-xs text-text-muted font-mono">{item.sub}</div>}
                      {item.price && (
                        <div className="text-sm font-bold text-accent-light mt-1">{item.price}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Code panel */}
        <div className="border-t lg:border-t-0 lg:border-l border-border bg-[#0b0f19] p-4 flex flex-col">
          <div className="text-xs font-bold text-white/80 mb-2">Código Bootstrap</div>
          <pre className="text-xs text-white/85 font-mono whitespace-pre overflow-auto flex-1 leading-relaxed">
            {code}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function BootstrapGridPlayground() {
  const [width, setWidth] = useState(1200);
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <div className="space-y-6">
      {/* Controls bar */}
      <div className="rounded-xl border border-border bg-card p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-semibold text-primary-light whitespace-nowrap">Ancho viewport</label>
          <input
            type="range"
            min={320}
            max={1500}
            value={width}
            onChange={(e) => setWidth(+e.target.value)}
            className="w-52 accent-[#6d28d9]"
          />
          <span className="text-sm font-mono text-accent-light min-w-[65px]">{width}px</span>
        </div>

        <span className="text-xs bg-primary/20 text-primary-light px-3 py-1 rounded-full font-bold">
          {bpLabel(width)}
        </span>

        <label className="flex items-center gap-2 text-sm text-text-muted cursor-pointer ml-auto">
          <input
            type="checkbox"
            checked={showOverlay}
            onChange={(e) => setShowOverlay(e.target.checked)}
          />
          Overlay 12 columnas
        </label>

        <button
          onClick={() => setWidth(1200)}
          className="text-xs bg-surface border border-border rounded-lg px-3 py-1.5 text-text-muted hover:text-primary-light transition-colors"
        >
          Reset
        </button>
      </div>

      {/* 4 grid examples */}
      {EXAMPLES.map((ex, idx) => (
        <GridExample key={idx} example={ex} width={width} showOverlay={showOverlay} />
      ))}
    </div>
  );
}
