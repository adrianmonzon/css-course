'use client';
import { useState, useId } from 'react';

/* ── Landing page sections with code panels + width slider + realistic mode ── */

function bpLabel(w) {
  if (w >= 1400) return 'xxl';
  if (w >= 1200) return 'xl';
  if (w >= 992) return 'lg';
  if (w >= 768) return 'md';
  if (w >= 576) return 'sm';
  return 'xs';
}

/* ── Section data ── */
const SECTIONS = [
  {
    name: 'Navbar',
    explain: [
      { cls: 'navbar navbar-expand-lg', text: 'Crea una barra de navegación que colapsa en pantallas < lg.' },
      { cls: 'container', text: 'Centra el contenido con márgenes laterales.' },
      { cls: 'navbar-brand', text: 'Estilo para el logo/nombre de la marca.' },
      { cls: 'navbar-toggler', text: 'Botón hamburguesa para pantallas pequeñas.' },
      { cls: 'collapse navbar-collapse', text: 'Contenedor que colapsa/se expande.' },
      { cls: 'nav-link', text: 'Estilo para los enlaces de navegación.' },
      { cls: 'ms-auto', text: 'Margen izquierdo automático → empuja la nav a la derecha.' },
    ],
    code: `<header class="glass p-2">
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">NexoStudio</a>
      <button class="navbar-toggler" data-bs-toggle="collapse"
              data-bs-target="#navMain">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMain">
        <ul class="navbar-nav ms-auto gap-lg-2">
          <li class="nav-item"><a class="nav-link" href="#">Servicios</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Precios</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Contacto</a></li>
          <li class="nav-item ms-lg-2">
            <a class="btn btn-primary btn-sm" href="#">Pedir presupuesto</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>`,
  },
  {
    name: 'Hero',
    explain: [
      { cls: 'row align-items-center g-4', text: 'Fila con items centrados verticalmente y gutter 4.' },
      { cls: 'col-12 col-lg-7', text: 'Texto: 100 % en móvil, 58 % desde lg.' },
      { cls: 'col-12 col-lg-5', text: 'Panel: 100 % en móvil, 42 % desde lg.' },
      { cls: 'display-6 fw-bold', text: 'Tipografía grande y negrita para el título.' },
      { cls: 'lead', text: 'Subtítulo con más tamaño.' },
      { cls: 'btn btn-primary btn-lg', text: 'Botón primario grande.' },
      { cls: 'btn btn-outline-primary btn-lg', text: 'Botón con borde, sin fondo.' },
    ],
    code: `<section class="hero p-4 p-md-5 mb-4">
  <div class="row align-items-center g-4">
    <div class="col-12 col-lg-7">
      <span class="badge text-bg-success mb-2">Agencia digital</span>
      <h1 class="display-6 fw-bold mb-2">
        Una landing moderna usando solo Bootstrap
      </h1>
      <p class="lead mb-3">
        Baja el slider para ver cómo reacciona el grid.
      </p>
      <div class="d-flex gap-2 flex-wrap">
        <a class="btn btn-primary btn-lg" href="#">Quiero mi web</a>
        <a class="btn btn-outline-primary btn-lg" href="#">Ver servicios</a>
      </div>
    </div>
    <div class="col-12 col-lg-5">
      <!-- Panel con grid interno col-md-6 -->
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <div class="p-3 border rounded-4 bg-white">
            <div class="small text-muted">Tiempo</div>
            <div class="h4 fw-bold">7-10d</div>
          </div>
        </div>
        <div class="col-12 col-md-6">...</div>
        <div class="col-12">...</div>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    name: 'Servicios',
    explain: [
      { cls: 'row g-4', text: 'Fila exterior: contenido (col-lg-7) + código (col-lg-5).' },
      { cls: 'row g-3 (interior)', text: 'Fila interior para las tarjetas de servicios.' },
      { cls: 'col-12 col-md-6 col-lg-4', text: '1/fila en móvil → 2 en md → 3 en lg.' },
      { cls: 'glass p-3 h-100', text: 'Card con efecto glass y 100 % de altura (tarjetas iguales).' },
    ],
    code: `<section class="sectionCard mb-4">
  <div class="p-4 p-md-5">
    <div class="row g-4">
      <div class="col-12 col-lg-7">
        <div class="row g-3">
          <div class="col-12 col-md-6 col-lg-4">
            <div class="glass p-3 h-100">
              <div class="fw-bold">UI/UX</div>
              <div class="small text-muted">Diseño, sistema visual</div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4">
            <div class="glass p-3 h-100">
              <div class="fw-bold">Frontend</div>
              <div class="small text-muted">Componentes y performance</div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4">
            <div class="glass p-3 h-100">
              <div class="fw-bold">SEO</div>
              <div class="small text-muted">Estructura y tracking</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    name: 'Precios',
    explain: [
      { cls: 'row g-3 justify-content-center', text: 'Centra las tarjetas horizontalmente.' },
      { cls: 'col-12 col-md-6 col-lg-4', text: '1/fila en móvil → 2 en md → 3 en lg.' },
      { cls: 'badge text-bg-primary', text: 'Etiqueta "Top" con fondo primario.' },
      { cls: 'h3 fw-bold', text: 'Precio grande y negrita.' },
    ],
    code: `<div class="row g-3 justify-content-center">
  <div class="col-12 col-md-6 col-lg-4">
    <div class="glass p-3 h-100">
      <div class="fw-bold">Starter</div>
      <div class="h3 fw-bold mb-0">299€</div>
      <div class="small text-muted">Landing</div>
    </div>
  </div>
  <div class="col-12 col-md-6 col-lg-4">
    <div class="glass p-3 h-100" style="border: 1px solid rgba(59,130,246,.30);">
      <span class="badge text-bg-primary">Top</span>
      <div class="fw-bold mt-2">Pro</div>
      <div class="h3 fw-bold mb-0">699€</div>
      <div class="small text-muted">Web completa</div>
    </div>
  </div>
  <div class="col-12 col-lg-4">
    <div class="glass p-3 h-100">
      <div class="fw-bold">Business</div>
      <div class="h3 fw-bold mb-0">1299€</div>
      <div class="small text-muted">Multi-página</div>
    </div>
  </div>
</div>`,
  },
  {
    name: 'Contacto',
    explain: [
      { cls: 'row g-3 (formulario)', text: 'Grid de campos.' },
      { cls: 'col-12 col-md-6', text: 'Nombre y Email: 2 por fila desde md.' },
      { cls: 'col-12', text: 'Mensaje y botón: ancho completo.' },
      { cls: 'form-control', text: 'Estilo de inputs Bootstrap.' },
      { cls: 'btn btn-primary w-100', text: 'Botón a ancho completo.' },
    ],
    code: `<div class="glass p-4">
  <h3 class="h4 fw-bold mb-1">Contacto</h3>
  <form>
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <label class="form-label">Nombre</label>
        <input class="form-control" placeholder="Tu nombre" />
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label">Email</label>
        <input class="form-control" type="email" placeholder="tu@email.com" />
      </div>
      <div class="col-12">
        <label class="form-label">Mensaje</label>
        <textarea class="form-control" rows="4"></textarea>
      </div>
      <div class="col-12">
        <button class="btn btn-primary w-100">Enviar</button>
      </div>
    </div>
  </form>
</div>`,
  },
  {
    name: 'Footer',
    explain: [
      { cls: 'row g-3 align-items-center', text: 'Fila centrada verticalmente.' },
      { cls: 'col-12 col-md-6', text: 'Izquierda: logo + copyright. Derecha: enlaces.' },
      { cls: 'text-md-end', text: 'Texto alineado a la derecha desde md.' },
    ],
    code: `<footer class="py-4" style="background: rgba(2,6,23,.92); color: white; border-radius: 18px;">
  <div class="p-4">
    <div class="row g-3 align-items-center">
      <div class="col-12 col-md-6">
        <div class="fw-bold">NexoStudio</div>
        <div class="small" style="opacity:.62">© 2025 · Demo Bootstrap</div>
      </div>
      <div class="col-12 col-md-6 text-md-end">
        <a href="#">Servicios</a>
        <a href="#" class="ms-3">Precios</a>
        <a href="#" class="ms-3">Contacto</a>
      </div>
    </div>
  </div>
</footer>`,
  },
];

/* ── Visual previews (simulated with project CSS) ── */

function NavbarPreview({ compact }) {
  return (
    <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm px-4 py-3">
      <div className={`flex items-center ${compact ? 'flex-col gap-2' : 'justify-between gap-3'}`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-400" />
          <span className="font-bold text-sm text-primary-light">NexoStudio</span>
        </div>
        {compact ? (
          <div className="text-xs text-text-muted">☰ Menú colapsado en móvil</div>
        ) : (
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <span>Servicios</span><span>Precios</span><span>Contacto</span>
            <span className="bg-primary text-white px-3 py-1 rounded-lg text-xs font-bold">Presupuesto</span>
          </div>
        )}
      </div>
    </div>
  );
}

function HeroPreview({ compact }) {
  return (
    <div className="rounded-xl border border-border p-4" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,.08), rgba(16,185,129,.06))' }}>
      <div className={compact ? 'space-y-3' : 'grid grid-cols-[1.4fr,1fr] gap-4 items-center'}>
        <div>
          <span className="text-xs bg-accent/20 text-accent-light px-2 py-0.5 rounded-full font-bold">Agencia digital</span>
          <h4 className="font-bold text-primary-light mt-2 text-sm">Una landing moderna con Bootstrap</h4>
          <p className="text-xs text-text-muted mt-1">Responsive, grid 12 columnas, componentes.</p>
          <div className="flex gap-2 mt-2">
            <span className="bg-primary text-white px-3 py-1 text-xs rounded-lg font-bold">Quiero mi web</span>
            <span className="border border-primary text-primary-light px-3 py-1 text-xs rounded-lg font-bold">Servicios</span>
          </div>
        </div>
        <div className="border border-border rounded-xl p-3 bg-card/60">
          <div className={compact ? 'space-y-2' : 'grid grid-cols-2 gap-2'}>
            <div className="border border-border rounded-lg p-2 text-center">
              <div className="text-xs text-text-muted">Tiempo</div>
              <div className="font-bold text-sm text-primary-light">7-10d</div>
            </div>
            <div className="border border-border rounded-lg p-2 text-center">
              <div className="text-xs text-text-muted">SEO</div>
              <div className="font-bold text-sm text-primary-light">Base</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesPreview({ compact }) {
  const services = [{ n: 'UI/UX', d: 'Diseño, sistema visual' }, { n: 'Frontend', d: 'Componentes y performance' }, { n: 'SEO', d: 'Estructura y tracking' }];
  return (
    <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {services.map((s) => (
        <div key={s.n} className="border border-border/60 rounded-xl p-3 bg-card/50 backdrop-blur-sm">
          <div className="font-bold text-sm text-primary-light">{s.n}</div>
          <div className="text-xs text-text-muted">{s.d}</div>
        </div>
      ))}
    </div>
  );
}

function PricingPreview({ compact }) {
  const plans = [
    { name: 'Starter', price: '299 €', desc: 'Landing', featured: false },
    { name: 'Pro', price: '699 €', desc: 'Web completa', featured: true },
    { name: 'Business', price: '1299 €', desc: 'Multi-página', featured: false },
  ];
  return (
    <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'} justify-items-center`}>
      {plans.map((p) => (
        <div
          key={p.name}
          className={`border rounded-xl p-4 w-full text-center ${
            p.featured ? 'border-primary/40 bg-primary/5' : 'border-border bg-card/50'
          }`}
        >
          {p.featured && <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full font-bold">Top</span>}
          <div className="font-bold text-sm text-primary-light mt-1">{p.name}</div>
          <div className="text-xl font-bold text-primary-light">{p.price}</div>
          <div className="text-xs text-text-muted">{p.desc}</div>
        </div>
      ))}
    </div>
  );
}

function ContactPreview({ compact }) {
  return (
    <div className="border border-border rounded-xl p-4 bg-card/50">
      <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="text-xs text-text-muted block mb-1">Nombre</label>
          <div className="border border-border rounded-lg px-3 py-2 text-xs text-text-muted bg-surface">Tu nombre</div>
        </div>
        <div>
          <label className="text-xs text-text-muted block mb-1">Email</label>
          <div className="border border-border rounded-lg px-3 py-2 text-xs text-text-muted bg-surface">tu@email.com</div>
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs text-text-muted block mb-1">Mensaje</label>
          <div className="border border-border rounded-lg px-3 py-2 text-xs text-text-muted bg-surface h-16">Cuéntanos…</div>
        </div>
        <div className={compact ? '' : 'sm:col-span-2'}>
          <div className="bg-primary text-white text-center py-2 rounded-lg text-sm font-bold">Enviar</div>
        </div>
      </div>
    </div>
  );
}

function FooterPreview({ compact }) {
  return (
    <div className="rounded-xl p-4" style={{ background: 'rgba(2,6,23,.92)' }}>
      <div className={`flex ${compact ? 'flex-col gap-2 text-center' : 'justify-between items-center'}`}>
        <div>
          <div className="font-bold text-white text-sm">NexoStudio</div>
          <div className="text-xs text-white/60">© 2025 · Demo Bootstrap</div>
        </div>
        <div className="flex gap-3 text-xs text-white/75">
          <span>Servicios</span><span>Precios</span><span>Contacto</span>
        </div>
      </div>
    </div>
  );
}

const PREVIEW_MAP = {
  Navbar: NavbarPreview,
  Hero: HeroPreview,
  Servicios: ServicesPreview,
  Precios: PricingPreview,
  Contacto: ContactPreview,
  Footer: FooterPreview,
};

/* ── Section component ── */
function LandingSection({ section, width, showCode }) {
  const compact = width < 768;
  const Preview = PREVIEW_MAP[section.name];

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div
        className="px-4 py-3 border-b border-border flex items-center justify-between"
        style={{ background: 'linear-gradient(180deg, rgba(59,130,246,.06), transparent)' }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xs bg-primary/20 text-primary-light px-2 py-0.5 rounded-full font-bold">Sección</span>
          <h3 className="font-semibold text-sm text-primary-light">{section.name}</h3>
        </div>
      </div>

      <div className={showCode ? 'grid lg:grid-cols-2' : ''}>
        {/* Preview */}
        <div className="p-4 bg-card">
          {Preview && <Preview compact={compact} />}
        </div>

        {/* Code + explanations */}
        {showCode && (
          <div className="border-t lg:border-t-0 lg:border-l border-border">
            {/* Class explanations */}
            <div className="p-3 border-b border-border bg-surface/50 space-y-1">
              {section.explain.map((e, i) => (
                <div key={i} className="flex items-start gap-2">
                  <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded text-xs font-mono shrink-0">
                    {e.cls}
                  </code>
                  <span className="text-xs text-text-muted">{e.text}</span>
                </div>
              ))}
            </div>
            {/* Code */}
            <div className="bg-[#0b0f19] p-4">
              <pre className="text-xs text-white/85 font-mono whitespace-pre overflow-auto leading-relaxed max-h-64">
                {section.code}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main component ── */
export default function BootstrapLandingPlayground() {
  const [width, setWidth] = useState(1200);
  const [showCode, setShowCode] = useState(true);
  const uid = useId();

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="rounded-xl border border-border bg-card p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-semibold text-primary-light whitespace-nowrap">Ancho web</label>
          <input
            type="range"
            min={360}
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
          <input type="checkbox" checked={showCode} onChange={(e) => setShowCode(e.target.checked)} defaultChecked />
          Mostrar código
        </label>
        <button
          onClick={() => { setWidth(1200); setShowCode(true); }}
          className="text-xs bg-surface border border-border rounded-lg px-3 py-1.5 text-text-muted hover:text-primary-light transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Simulated viewport */}
      <div
        className="mx-auto transition-all duration-200"
        style={{ maxWidth: width }}
      >
        <div className="space-y-4">
          {SECTIONS.map((s, i) => (
            <LandingSection key={i} section={s} width={width} showCode={showCode} />
          ))}
        </div>
      </div>
    </div>
  );
}
