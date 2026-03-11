'use client';
import { useState } from 'react';

/*
 * Tailwind landing page showcase.
 * Shows 5 landing page sections (navbar, hero, features, pricing, FAQ) with
 * preview + code side by side, plus a setup/config section.
 * Collapse/expand per section.
 */

const SECTIONS = [
  {
    name: 'Navbar',
    code: `<nav class="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm
            dark:border-slate-800 dark:bg-slate-900">
  <div class="flex items-center justify-between gap-3">
    <div class="flex items-center gap-3">
      <div class="h-9 w-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400"></div>
      <div class="leading-tight">
        <p class="text-sm font-semibold">Nebula</p>
        <p class="text-xs text-slate-600 dark:text-slate-300">UI kit</p>
      </div>
    </div>
    <div class="hidden md:flex items-center gap-6 text-sm text-slate-600">
      <a class="hover:text-slate-900" href="#">Features</a>
      <a class="hover:text-slate-900" href="#">Pricing</a>
      <a class="hover:text-slate-900" href="#">FAQ</a>
    </div>
    <div class="flex items-center gap-2">
      <button class="rounded-xl border bg-white px-3 py-2 text-sm hover:bg-slate-50">Sign in</button>
      <button class="rounded-xl bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800">Get started</button>
    </div>
  </div>
</nav>`,
    preview: (
      <div className="rounded-xl border border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400" />
            <div>
              <p className="text-sm font-semibold text-primary-light">Nebula</p>
              <p className="text-xs text-text-muted">UI kit</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs text-text-muted">
            <span>Features</span><span>Pricing</span><span>FAQ</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="border border-border rounded-lg px-3 py-1.5 text-xs">Sign in</span>
            <span className="bg-primary text-white rounded-lg px-3 py-1.5 text-xs font-bold">Get started</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: 'Hero',
    code: `<section class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm
                dark:border-slate-800 dark:bg-slate-900">
  <div class="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1
              text-sm font-medium text-indigo-700">
    <span class="h-2 w-2 rounded-full bg-indigo-500"></span>
    Nuevo: plantillas premium
  </div>
  <div class="mt-4 grid gap-6 md:grid-cols-2 md:items-center">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">
        Construye una UI impecable en horas, no días.
      </h1>
      <p class="mt-2 text-sm text-slate-600">Componentes modernos con Tailwind.</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <button class="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white">Empezar</button>
        <button class="rounded-xl border bg-white px-4 py-2 text-sm">Ver demo</button>
      </div>
    </div>
    <!-- Dashboard card con borde gradiente -->
    <div class="rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 p-[1px]">
      <div class="rounded-2xl bg-white p-4 dark:bg-slate-950">...</div>
    </div>
  </div>
</section>`,
    preview: (
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400">
          <span className="h-2 w-2 rounded-full bg-indigo-500" />
          Nuevo: plantillas premium
        </div>
        <div className="mt-3 grid gap-4 md:grid-cols-2 items-center">
          <div>
            <h3 className="text-lg font-bold text-primary-light">Construye una UI impecable en horas, no días.</h3>
            <p className="mt-1 text-sm text-text-muted">Componentes modernos con Tailwind, estados y responsive listos.</p>
            <div className="mt-3 flex gap-2">
              <span className="bg-primary text-white px-4 py-2 text-xs rounded-lg font-bold">Empezar</span>
              <span className="border border-border px-4 py-2 text-xs rounded-lg text-text-muted">Ver demo</span>
            </div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 p-[1px]">
            <div className="rounded-xl bg-card p-4 space-y-2">
              <div className="flex justify-between text-xs"><span className="font-semibold text-primary-light">Actividad</span><span className="text-text-muted">Hoy</span></div>
              <div className="border border-border rounded-lg p-2"><p className="text-xs font-medium text-primary-light">Landing publicada</p><p className="text-xs text-text-muted">+24% conversión</p></div>
              <div className="border border-border rounded-lg p-2"><p className="text-xs font-medium text-primary-light">Sistema de diseño</p><p className="text-xs text-text-muted">Tokens + componentes</p></div>
              <div className="h-2 w-full rounded-full bg-surface"><div className="h-2 w-2/3 rounded-full bg-primary" /></div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: 'Features',
    code: `<section class="rounded-3xl border border-slate-200 bg-white p-6
                dark:border-slate-800 dark:bg-slate-900">
  <h2 class="text-xl font-bold tracking-tight">Todo lo necesario para shippear rápido</h2>
  <p class="mt-2 text-sm text-slate-600">Patrones reales, accesibles y consistentes.</p>
  <div class="mt-5 grid gap-3 md:grid-cols-2">
    <article class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm
                    dark:border-slate-800 dark:bg-slate-950">
      <div class="h-10 w-10 rounded-2xl bg-indigo-50 flex items-center justify-center">
        <span class="h-2.5 w-2.5 rounded-full bg-indigo-500"></span>
      </div>
      <p class="mt-3 font-semibold">Componentes</p>
      <p class="mt-1 text-sm text-slate-600">Cards, modales, navbars, pricing…</p>
    </article>
    <!-- más features... -->
  </div>
</section>`,
    preview: (
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-base font-bold text-primary-light">Todo lo necesario para shippear rápido</h3>
        <p className="mt-1 text-sm text-text-muted">Patrones reales, accesibles y consistentes.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { name: 'Componentes', desc: 'Cards, modales, navbars, pricing…', color: 'bg-indigo-500' },
            { name: 'Estados', desc: 'hover, focus, dark, disabled…', color: 'bg-cyan-500' },
            { name: 'Responsive', desc: 'sm/md/lg listo con grid/flex.', color: 'bg-emerald-500' },
            { name: 'DX', desc: 'Consistencia con tokens y @apply.', color: 'bg-rose-500' },
          ].map((f) => (
            <div key={f.name} className="rounded-xl border border-border bg-surface p-3">
              <div className="h-8 w-8 rounded-xl bg-surface flex items-center justify-center border border-border">
                <span className={`h-2 w-2 rounded-full ${f.color}`} />
              </div>
              <p className="mt-2 font-semibold text-sm text-primary-light">{f.name}</p>
              <p className="text-xs text-text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: 'Pricing',
    code: `<section class="rounded-3xl border border-slate-200 bg-white p-6
                dark:border-slate-800 dark:bg-slate-900">
  <h2 class="text-xl font-bold">Planes simples</h2>
  <p class="mt-2 text-sm text-slate-600">Sin letra pequeña. Cancela cuando quieras.</p>
  <div class="mt-5 grid gap-3 md:grid-cols-2">
    <!-- Starter -->
    <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p class="text-sm font-semibold">Starter</p>
      <p class="mt-2 text-3xl font-bold">0€</p>
      <ul class="mt-4 space-y-2 text-sm">
        <li>• Componentes básicos</li>
        <li>• Modo oscuro</li>
        <li>• Responsive</li>
      </ul>
      <button class="mt-5 w-full rounded-xl border bg-white px-4 py-2 text-sm font-semibold
                     hover:bg-slate-50">Empezar</button>
    </article>
    <!-- Pro con borde gradiente -->
    <div class="rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 p-[1px]">
      <article class="rounded-2xl bg-white p-5">
        <span class="badge">Popular</span>
        <p class="text-sm font-semibold">Pro</p>
        <p class="mt-2 text-3xl font-bold">19€<span class="text-sm">/mes</span></p>
        <button class="mt-5 w-full rounded-xl bg-slate-900 text-white px-4 py-2 text-sm">
          Comprar Pro
        </button>
      </article>
    </div>
  </div>
</section>`,
    preview: (
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-base font-bold text-primary-light">Planes simples</h3>
        <p className="mt-1 text-sm text-text-muted">Sin letra pequeña. Cancela cuando quieras.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-sm font-semibold text-primary-light">Starter</p>
            <p className="text-2xl font-bold text-primary-light mt-1">0 €</p>
            <ul className="mt-3 space-y-1 text-xs text-text-muted">
              <li className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Componentes básicos</li>
              <li className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Modo oscuro</li>
              <li className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Responsive</li>
            </ul>
            <div className="mt-3 text-center border border-border rounded-lg py-1.5 text-xs font-bold text-text-muted">Empezar</div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-400 p-[1px]">
            <div className="rounded-xl bg-card p-4 h-full">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-primary-light">Pro</p>
                <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full font-bold">Popular</span>
              </div>
              <p className="text-2xl font-bold text-primary-light mt-1">19 €<span className="text-xs font-normal text-text-muted">/mes</span></p>
              <ul className="mt-3 space-y-1 text-xs text-text-muted">
                <li className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Todo en Starter</li>
                <li className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Plantillas premium</li>
                <li className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Tokens + @apply</li>
              </ul>
              <div className="mt-3 text-center bg-primary text-white rounded-lg py-1.5 text-xs font-bold">Comprar Pro</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: 'FAQ',
    code: `<section class="rounded-3xl border border-slate-200 bg-white p-6
                dark:border-slate-800 dark:bg-slate-900">
  <h2 class="text-xl font-bold">Preguntas frecuentes</h2>
  <div class="mt-5 space-y-3">
    <details class="group rounded-2xl border border-slate-200 bg-white p-4
                    shadow-sm open:shadow-md dark:border-slate-800">
      <summary class="cursor-pointer list-none flex items-center justify-between gap-3">
        <span class="font-semibold">¿Necesito CSS extra?</span>
        <span class="text-slate-500 group-open:rotate-45 transition">+</span>
      </summary>
      <p class="mt-2 text-sm text-slate-600">
        Normalmente no. Si repites patrones, usa @apply dentro de @layer components.
      </p>
    </details>
  </div>
</section>`,
    preview: (
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-base font-bold text-primary-light">Preguntas frecuentes</h3>
        <div className="mt-3 space-y-2">
          <details className="group rounded-lg border border-border bg-surface p-3">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-primary-light">¿Necesito CSS extra?</span>
              <span className="text-text-muted group-open:rotate-45 transition">+</span>
            </summary>
            <p className="mt-2 text-xs text-text-muted">
              En la mayoría de casos, no. Si repites patrones, usa <code className="text-accent-light">@apply</code> dentro de <code className="text-accent-light">@layer components</code>.
            </p>
          </details>
          <details className="group rounded-lg border border-border bg-surface p-3">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-primary-light">¿Cómo gestiono hover/dark/responsive?</span>
              <span className="text-text-muted group-open:rotate-45 transition">+</span>
            </summary>
            <p className="mt-2 text-xs text-text-muted">
              Con variants: <code className="text-accent-light">hover:</code>, <code className="text-accent-light">md:</code>, <code className="text-accent-light">dark:</code>, <code className="text-accent-light">group-hover:</code>, etc.
            </p>
          </details>
        </div>
      </div>
    ),
  },
];

/* ── Section component ── */
function ShowcaseSection({ section, isOpen, toggle }) {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-card/60 transition-colors"
        style={{ background: 'linear-gradient(180deg,rgba(109,40,217,.04),transparent)' }}
        onClick={toggle}
      >
        <div className="flex items-center gap-2">
          <span className="text-xs bg-primary/20 text-primary-light px-2 py-0.5 rounded-full font-bold">Sección</span>
          <h3 className="font-semibold text-sm text-primary-light">{section.name}</h3>
        </div>
        <button className="text-xs border border-border rounded-lg px-3 py-1 text-text-muted hover:text-primary-light">
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>

      {/* Content */}
      {isOpen && (
        <div className="grid lg:grid-cols-2 border-t border-border">
          {/* Preview */}
          <div className="p-4 bg-card/40">{section.preview}</div>
          {/* Code */}
          <div className="border-t lg:border-t-0 lg:border-l border-border bg-[#0b0f19] p-4">
            <div className="text-xs font-bold text-white/70 mb-2">Código Tailwind</div>
            <pre className="text-xs text-white/85 font-mono whitespace-pre overflow-auto leading-relaxed max-h-72">
              {section.code}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Setup / Config section ── */
function SetupSection() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="px-4 py-3 border-b border-border" style={{ background: 'linear-gradient(180deg,rgba(109,40,217,.04),transparent)' }}>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-accent/20 text-accent-light px-2 py-0.5 rounded-full font-bold">Setup</span>
          <h3 className="font-semibold text-sm text-primary-light">tailwind.config.js + @layer / @apply / @variants</h3>
        </div>
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="p-4 bg-card/40 space-y-3">
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="text-sm font-semibold text-primary-light mb-2">Qué estás viendo aquí</p>
            <ul className="text-xs text-text-muted space-y-1 list-disc pl-4">
              <li><code className="text-accent-light">@layer</code>: colocas estilos en <code className="text-accent-light">base/components/utilities</code>.</li>
              <li><code className="text-accent-light">@apply</code>: compones utilidades en clases tipo <code className="text-accent-light">.btn</code>, <code className="text-accent-light">.card</code>.</li>
              <li><code className="text-accent-light">@variants</code>: directiva legacy (v1/v2) para generar variantes.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-3">
            <p className="text-xs text-yellow-300">
              <strong>Nota:</strong> <code className="text-accent-light">@variants</code> es de Tailwind v1/v2.
              En proyectos actuales se sustituye por variants en config (v2), plugins (v3), o <code className="text-accent-light">@custom-variant</code> en v4.
            </p>
          </div>
        </div>

        <div className="border-t lg:border-t-0 lg:border-l border-border bg-[#0b0f19] p-4 space-y-4">
          <div>
            <p className="text-xs font-bold text-white/60 mb-2">tailwind.config.js</p>
            <pre className="text-xs text-white/85 font-mono whitespace-pre overflow-auto leading-relaxed max-h-56">{`/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,js,ts,jsx,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        ui: ['ui-sans-serif','system-ui','Segoe UI','Roboto'],
      },
      borderRadius: { 'xl': '0.9rem', '2xl': '1.25rem' },
    },
  },
  plugins: [
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
  ],
};`}</pre>
          </div>
          <div>
            <p className="text-xs font-bold text-white/60 mb-2">app.css (ejemplo con @layer + @apply)</p>
            <pre className="text-xs text-white/85 font-mono whitespace-pre overflow-auto leading-relaxed max-h-56">{`@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { @apply bg-slate-50 text-slate-900; }
}

@layer components {
  .card {
    @apply rounded-2xl border border-slate-200
           bg-white p-6 shadow-sm
           dark:border-slate-800 dark:bg-slate-900;
  }
  .btn-primary {
    @apply inline-flex items-center gap-2 rounded-xl
           px-4 py-2 text-sm font-semibold
           bg-slate-900 text-white shadow-sm
           hover:bg-slate-800 active:scale-[0.98];
  }
}

@layer utilities {
  .text-balance { text-wrap: balance; }
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main component ── */
export default function TailwindLandingShowcase() {
  const [openSet, setOpenSet] = useState(new Set(SECTIONS.map((_, i) => i)));

  const toggle = (idx) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const expandAll = () => setOpenSet(new Set(SECTIONS.map((_, i) => i)));
  const collapseAll = () => setOpenSet(new Set());

  return (
    <div className="space-y-4">
      {/* Global controls */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={expandAll}
          className="text-xs border border-border rounded-lg px-3 py-1.5 text-text-muted hover:text-primary-light transition-colors"
        >
          Expandir todo
        </button>
        <button
          onClick={collapseAll}
          className="text-xs border border-border rounded-lg px-3 py-1.5 text-text-muted hover:text-primary-light transition-colors"
        >
          Contraer todo
        </button>
        <p className="text-xs text-text-muted ml-auto">
          Cada sección muestra el resultado visual + el código Tailwind correspondiente.
        </p>
      </div>

      {/* Landing sections */}
      {SECTIONS.map((s, i) => (
        <ShowcaseSection key={i} section={s} isOpen={openSet.has(i)} toggle={() => toggle(i)} />
      ))}

      {/* Setup section */}
      <SetupSection />
    </div>
  );
}
