'use client';
import { useState } from 'react';

/*
 * Interactive Tailwind CSS variant demos.
 * Covers: hover, focus, active, disabled, responsive (simulated), dark mode.
 * Also: spacing scale visual, color palette, and a comparison panel.
 */

/* ── Comparison: Traditional CSS vs Tailwind ── */
function ComparisonSection() {
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-primary-light mb-4">CSS Tradicional vs Tailwind</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
          <p className="text-sm font-semibold text-red-400 mb-2">❌ CSS Tradicional</p>
          <pre className="text-xs font-mono text-text-muted whitespace-pre leading-relaxed">{`.card {
  padding: 1.5rem;
  border-radius: 1rem;
  background: white;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 2px rgba(0,0,0,.05);
}
.card:hover {
  box-shadow: 0 4px 6px rgba(0,0,0,.1);
}`}</pre>
        </div>
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
          <p className="text-sm font-semibold text-accent-light mb-2">✅ Tailwind</p>
          <pre className="text-xs font-mono text-text-muted whitespace-pre leading-relaxed">{`<div class="p-6 rounded-lg 
     bg-white border border-slate-200
     shadow-sm hover:shadow-md">
  Card content
</div>`}</pre>
          <p className="text-xs text-accent-light mt-3 font-semibold">
            💡 Utility-First: clases reutilizables en HTML. Prototipado rápido, consistencia visual, escalable.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Pros / Cons ── */
function ProsConsSection() {
  return (
    <section className="grid md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-accent/20 bg-accent/5 p-5">
        <h3 className="font-semibold text-accent-light mb-3">✅ Ventajas</h3>
        <ul className="space-y-2 text-sm text-text-muted">
          <li>• Prototipado rápido sin escribir CSS</li>
          <li>• Consistencia visual con tokens compartidos</li>
          <li>• Responsive: <code className="text-accent-light bg-code-bg px-1 rounded">md:</code>, <code className="text-accent-light bg-code-bg px-1 rounded">lg:</code> sin media queries manuales</li>
          <li>• Estados incorporados: <code className="text-accent-light bg-code-bg px-1 rounded">hover:</code>, <code className="text-accent-light bg-code-bg px-1 rounded">focus:</code>, <code className="text-accent-light bg-code-bg px-1 rounded">dark:</code></li>
          <li>• Purging automático elimina CSS no usado → bundles pequeños</li>
        </ul>
      </div>
      <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
        <h3 className="font-semibold text-yellow-400 mb-3">⚠️ Desventajas</h3>
        <ul className="space-y-2 text-sm text-text-muted">
          <li>• HTML con muchas clases (puede parecer ruidoso)</li>
          <li>• Curva de aprendizaje inicial</li>
          <li>• Requiere build (PostCSS, Vite, Next.js…)</li>
          <li>• CSS no está separado del HTML</li>
          <li>• Usa <code className="text-accent-light bg-code-bg px-1 rounded">@apply</code> si repites clases demasiado</li>
        </ul>
      </div>
    </section>
  );
}

/* ── Spacing scale visual ── */
function SpacingSection() {
  const SPACING = [
    { cls: 'p-1', px: '4px' },
    { cls: 'p-2', px: '8px' },
    { cls: 'p-4', px: '16px' },
    { cls: 'p-6', px: '24px' },
    { cls: 'p-8', px: '32px' },
  ];
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-primary-light mb-2">Escala de Espaciado</h3>
      <p className="text-sm text-text-muted mb-4">Cada paso = 0.25rem (4px). Ritmo visual consistente:</p>
      <div className="flex items-end gap-3 flex-wrap">
        {SPACING.map((s) => (
          <div key={s.cls} className="flex flex-col items-center gap-1">
            <div className="bg-primary/30 border-2 border-primary/50 rounded" style={{ padding: s.px }}>
              <span className="text-xs font-mono text-primary-light whitespace-nowrap">{s.cls}</span>
            </div>
            <span className="text-xs text-text-muted">{s.px}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Color palette visual ── */
function ColorSection() {
  const SHADES = [
    { name: 'indigo-50', bg: '#eef2ff' },
    { name: 'indigo-100', bg: '#e0e7ff' },
    { name: 'indigo-300', bg: '#a5b4fc' },
    { name: 'indigo-500', bg: '#6366f1', text: 'white' },
    { name: 'indigo-700', bg: '#4338ca', text: 'white' },
    { name: 'indigo-900', bg: '#312e81', text: 'white' },
  ];
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-primary-light mb-2">Paleta de Colores</h3>
      <p className="text-sm text-text-muted mb-4">11 tonos por color. Ejemplo Indigo:</p>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {SHADES.map((s) => (
          <div
            key={s.name}
            className="h-10 rounded-lg flex items-center justify-center text-xs font-mono font-bold px-1"
            style={{ background: s.bg, color: s.text || '#0c0c14' }}
          >
            {s.name}
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs font-mono text-text-muted space-y-0.5">
        <div><code className="text-accent-light">bg-indigo-500</code> · <code className="text-accent-light">text-indigo-700</code> · <code className="text-accent-light">border-indigo-200</code></div>
        <div><code className="text-accent-light">hover:bg-indigo-600</code> · <code className="text-accent-light">dark:text-indigo-100</code></div>
      </div>
    </section>
  );
}

/* ── Breakpoints ── */
function BreakpointsSection() {
  const BPS = [
    { prefix: 'sm:', px: '640px', desc: 'Móvil grande' },
    { prefix: 'md:', px: '768px', desc: 'Tablet' },
    { prefix: 'lg:', px: '1024px', desc: 'Desktop' },
    { prefix: 'xl:', px: '1280px', desc: 'Desktop grande' },
    { prefix: '2xl:', px: '1536px', desc: 'Ultra wide' },
  ];
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-primary-light mb-2">Breakpoints Responsive</h3>
      <p className="text-sm text-text-muted mb-4">Prefijos de breakpoint como variantes:</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {BPS.map((b) => (
          <div key={b.prefix} className="rounded-lg bg-surface p-3 text-center">
            <code className="text-accent-light font-mono text-sm font-bold">{b.prefix}</code>
            <div className="text-xs text-text-muted mt-1">{b.px}</div>
            <div className="text-xs text-text-muted">{b.desc}</div>
          </div>
        ))}
      </div>
      <pre className="mt-4 text-xs font-mono text-text-muted bg-surface rounded-lg p-3 overflow-auto">{`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- 1 col en móvil, 2 en tablet, 3 en desktop -->
</div>`}</pre>
    </section>
  );
}

/* ── Interactive variant demos ── */
function VariantsSection() {
  return (
    <section className="rounded-xl border border-border bg-card p-6 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-primary-light mb-1">Variants Interactivos</h3>
        <p className="text-sm text-text-muted">
          Los variants son prefijos que aplican estilos según una condición. Pruébalos directamente:
        </p>
      </div>

      {/* hover: */}
      <div className="rounded-lg bg-blue-500/5 border border-blue-500/20 p-4">
        <p className="font-semibold text-blue-400 text-sm mb-2">🖱️ hover: — &quot;Cuando pasas el ratón&quot;</p>
        <div className="grid md:grid-cols-2 gap-3 items-center">
          <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3">{`<button class="bg-indigo-600 
       hover:bg-indigo-700">
  Hover sobre mí
</button>`}</pre>
          <div className="text-center">
            <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-800 transition-colors cursor-pointer">
              Pasa el ratón aquí
            </button>
          </div>
        </div>
      </div>

      {/* focus: */}
      <div className="rounded-lg bg-green-500/5 border border-green-500/20 p-4">
        <p className="font-semibold text-green-400 text-sm mb-2">⌨️ focus: — &quot;Cuando tiene foco&quot;</p>
        <div className="grid md:grid-cols-2 gap-3 items-center">
          <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3">{`<input class="border 
       focus:ring-2 
       focus:ring-green-400" />`}</pre>
          <div className="text-center">
            <input
              type="text"
              className="px-4 py-2 border-2 border-gray-600 rounded-lg bg-surface text-text focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none w-full max-w-xs"
              placeholder="Haz click aquí"
            />
          </div>
        </div>
      </div>

      {/* active: */}
      <div className="rounded-lg bg-purple-500/5 border border-purple-500/20 p-4">
        <p className="font-semibold text-purple-400 text-sm mb-2">🔥 active: — &quot;Mientras está siendo pulsado&quot;</p>
        <div className="grid md:grid-cols-2 gap-3 items-center">
          <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3">{`<button class="bg-purple-600 
       active:scale-95">
  Presiona
</button>`}</pre>
          <div className="text-center">
            <button className="px-5 py-2.5 bg-purple-600 text-white rounded-lg font-semibold active:scale-95 transition-transform cursor-pointer">
              Mantén pulsado aquí
            </button>
          </div>
        </div>
      </div>

      {/* disabled: */}
      <div className="rounded-lg bg-red-500/5 border border-red-500/20 p-4">
        <p className="font-semibold text-red-400 text-sm mb-2">🚫 disabled: — &quot;Cuando está deshabilitado&quot;</p>
        <div className="grid md:grid-cols-2 gap-3 items-center">
          <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3">{`<button disabled 
        class="disabled:opacity-50">
  No disponible
</button>`}</pre>
          <div className="text-center">
            <button disabled className="px-5 py-2.5 bg-red-600 text-white rounded-lg font-semibold disabled:opacity-50 cursor-not-allowed">
              Deshabilitado
            </button>
          </div>
        </div>
      </div>

      {/* Responsive grid demo */}
      <div className="rounded-lg bg-cyan-500/5 border border-cyan-500/20 p-4">
        <p className="font-semibold text-cyan-400 text-sm mb-2">📱 Responsive — Redimensiona la ventana para ver el efecto</p>
        <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3 mb-3">{`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div>Box 1</div>  <div>Box 2</div>  <div>Box 3</div>
</div>`}</pre>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="h-16 bg-blue-600/30 rounded-lg flex items-center justify-center text-sm font-bold text-blue-300">Box 1</div>
          <div className="h-16 bg-purple-600/30 rounded-lg flex items-center justify-center text-sm font-bold text-purple-300">Box 2</div>
          <div className="h-16 bg-pink-600/30 rounded-lg flex items-center justify-center text-sm font-bold text-pink-300">Box 3</div>
        </div>
      </div>

      {/* Variants summary */}
      <div className="rounded-lg bg-yellow-500/5 border border-yellow-500/20 p-4">
        <h4 className="font-semibold text-yellow-400 text-sm mb-3">📋 Resumen de Variants</h4>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-text-muted">
          <div>
            <p className="font-semibold text-primary-light mb-1">De Interacción:</p>
            <ul className="text-xs space-y-1">
              <li>• <code className="font-mono text-accent-light">hover:</code> = al pasar ratón</li>
              <li>• <code className="font-mono text-accent-light">focus:</code> = cuando tiene foco</li>
              <li>• <code className="font-mono text-accent-light">active:</code> = mientras se pulsa</li>
              <li>• <code className="font-mono text-accent-light">disabled:</code> = deshabilitado</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-primary-light mb-1">De Pantalla y Tema:</p>
            <ul className="text-xs space-y-1">
              <li>• <code className="font-mono text-accent-light">sm:</code>, <code className="font-mono text-accent-light">md:</code>, <code className="font-mono text-accent-light">lg:</code> = breakpoints</li>
              <li>• <code className="font-mono text-accent-light">dark:</code> = modo oscuro</li>
              <li>• <code className="font-mono text-accent-light">portrait:</code>, <code className="font-mono text-accent-light">landscape:</code> = orientación</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Practical examples ── */
function PracticalExamples() {
  return (
    <section className="rounded-xl border border-border bg-card p-6 space-y-6">
      <h3 className="text-lg font-semibold text-primary-light">Ejemplos Prácticos</h3>

      {/* Card */}
      <div>
        <h4 className="text-sm font-semibold text-primary-light mb-3">Card</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3">{`<article class="rounded-xl border 
         border-slate-200 bg-white p-6 
         shadow-sm hover:shadow-md">
  <h3 class="text-lg font-semibold">Título</h3>
  <p class="text-sm text-slate-600 mb-4">Descripción</p>
  <button class="bg-indigo-600 text-white 
                 rounded-lg px-4 py-2">
    Ver más
  </button>
</article>`}</pre>
          <div>
            <article className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-base font-semibold text-primary-light mb-2">Título</h3>
              <p className="text-sm text-text-muted mb-4">Descripción con contenido de ejemplo.</p>
              <button className="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-indigo-700 transition cursor-pointer">
                Ver más
              </button>
            </article>
          </div>
        </div>
      </div>

      {/* Flexbox */}
      <div>
        <h4 className="text-sm font-semibold text-primary-light mb-3">Flexbox</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <pre className="text-xs font-mono text-text-muted bg-surface rounded-lg p-3">{`<div class="flex items-center 
     justify-between gap-3 p-4">
  <div>Izquierda</div>
  <div>Centro</div>
  <div>Derecha</div>
</div>`}</pre>
          <div className="flex items-center justify-between gap-3 p-4 bg-surface rounded-lg">
            <div className="font-semibold text-sm text-primary-light">Izquierda</div>
            <div className="text-sm text-text-muted">Centro</div>
            <div className="text-sm text-text-muted">Derecha</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Main export ── */
export default function TailwindGuidePlayground() {
  return (
    <div className="space-y-6">
      <ComparisonSection />
      <ProsConsSection />
      <SpacingSection />
      <ColorSection />
      <BreakpointsSection />
      <PracticalExamples />
      <VariantsSection />
    </div>
  );
}
