import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Tema 8 — SASS/SCSS" };

export default function Tema8Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 8 — SASS/SCSS</h1>
      <p className="text-text-muted mb-8 text-sm">
        Preprocesamiento CSS: variables, nesting, mixins, funciones, bucles y modularización.
      </p>

      {/* ═══ 1. ¿QUÉ ES SASS? ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">1. ¿Qué es SASS?</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          SASS (Syntactically Awesome Style Sheets) es un preprocesador CSS que extiende el lenguaje con variables,
          nesting, mixins, funciones y más. El código SASS/SCSS se compila a CSS estándar.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-primary-light mb-2">SASS (indentado)</h3>
            <CodeBlock language="sass">{`$color: #6d28d9\n\n.btn\n  background: $color\n  &:hover\n    background: darken($color, 10%)`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-accent-light mb-2">SCSS (con llaves) ✅</h3>
            <CodeBlock language="scss">{`$color: #6d28d9;\n\n.btn {\n  background: $color;\n  &:hover {\n    background: darken($color, 10%);\n  }\n}`}</CodeBlock>
          </div>
        </div>
        <InfoBox type="tip">SCSS es la sintaxis más utilizada porque es compatible con CSS estándar.</InfoBox>
      </section>

      {/* ═══ 2. INSTALACIÓN ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">2. Instalación</h2>
        <CodeBlock language="bash">{`# Instalación global
npm install -g sass

# En un proyecto
npm install --save-dev sass

# Compilar
sass input.scss output.css

# Watch mode
sass --watch src/styles:dist/css`}</CodeBlock>
      </section>

      {/* ═══ 3. VARIABLES ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">3. Variables</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          Las variables SCSS (<code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">$variable</code>) se resuelven en
          tiempo de compilación, a diferencia de las variables CSS nativas (<code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">--var</code>).
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs font-semibold text-primary-light mb-1 uppercase tracking-wider">SCSS</p>
            <CodeBlock language="scss">{`$primary: #6d28d9;\n$font: 'Inter', sans-serif;\n$spacing: 1rem;\n\nbody {\n  font-family: $font;\n  color: $primary;\n  padding: $spacing;\n}`}</CodeBlock>
          </div>
          <div>
            <p className="text-xs font-semibold text-accent-light mb-1 uppercase tracking-wider">CSS compilado</p>
            <CodeBlock language="css">{`body {\n  font-family: 'Inter', sans-serif;\n  color: #6d28d9;\n  padding: 1rem;\n}`}</CodeBlock>
          </div>
        </div>
      </section>

      {/* ═══ 4. NESTING ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">4. Nesting</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          Anida selectores siguiendo la estructura del HTML.
          <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded ml-1">&amp;</code> referencia al selector padre.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs font-semibold text-primary-light mb-1 uppercase tracking-wider">SCSS</p>
            <CodeBlock language="scss">{`.card {\n  border-radius: 8px;\n  overflow: hidden;\n\n  &__header {   // .card__header (BEM)\n    padding: 1rem;\n    background: $primary;\n  }\n\n  &__body {     // .card__body\n    padding: 1rem;\n  }\n\n  &--featured { // .card--featured\n    border: 2px solid gold;\n  }\n\n  &:hover {\n    box-shadow: 0 4px 12px rgba(0,0,0,0.15);\n  }\n}`}</CodeBlock>
          </div>
          <div>
            <p className="text-xs font-semibold text-accent-light mb-1 uppercase tracking-wider">CSS compilado</p>
            <CodeBlock language="css">{`.card { border-radius: 8px; overflow: hidden; }\n.card__header { padding: 1rem; background: #6d28d9; }\n.card__body { padding: 1rem; }\n.card--featured { border: 2px solid gold; }\n.card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); }`}</CodeBlock>
          </div>
        </div>
        <InfoBox type="warning">No anidar más de 3 niveles. Demasiado nesting genera selectores muy específicos.</InfoBox>
      </section>

      {/* ═══ 5. MIXINS ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">5. Mixins</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          Bloques reutilizables de CSS con parámetros. Similares a funciones.
        </p>
        <CodeBlock language="scss">{`@mixin flex-center($direction: row) {
  display: flex;
  flex-direction: $direction;
  justify-content: center;
  align-items: center;
}

@mixin respond-to($breakpoint) {
  @if $breakpoint == tablet {
    @media (min-width: 768px) { @content; }
  } @else if $breakpoint == desktop {
    @media (min-width: 1024px) { @content; }
  }
}

.container {
  @include flex-center(column);
  
  @include respond-to(tablet) {
    @include flex-center(row);
  }
}`}</CodeBlock>
      </section>

      {/* ═══ 6. FUNCIONES ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">6. Funciones</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          SASS incluye funciones de color y permite crear funciones personalizadas con <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">@function</code>.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-primary-light mb-1 uppercase tracking-wider">Funciones integradas</p>
            <CodeBlock language="scss">{`$color: #6d28d9;\n\n.hover { background: darken($color, 10%); }\n.light { background: lighten($color, 20%); }\n.alpha { background: rgba($color, 0.5); }\n.mix   { background: mix($color, #000, 50%); }`}</CodeBlock>
          </div>
          <div>
            <p className="text-xs font-semibold text-accent-light mb-1 uppercase tracking-wider">Funciones custom</p>
            <CodeBlock language="scss">{`@function rem($px) {\n  @return ($px / 16) * 1rem;\n}\n\n.title {\n  font-size: rem(24); // → 1.5rem\n  margin-bottom: rem(16); // → 1rem\n}`}</CodeBlock>
          </div>
        </div>
      </section>

      {/* ═══ 7. LOOPS ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">7. Loops y Maps</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          Generar CSS automáticamente con <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">@each</code> y mapas SCSS.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-primary-light mb-1 uppercase tracking-wider">SCSS</p>
            <CodeBlock language="scss">{`$colors: (\n  primary: #6d28d9,\n  success: #10b981,\n  danger: #ef4444\n);\n\n@each $name, $color in $colors {\n  .btn--#{$name} {\n    background: $color;\n    color: white;\n    &:hover {\n      background: darken($color, 10%);\n    }\n  }\n}`}</CodeBlock>
          </div>
          <div>
            <p className="text-xs font-semibold text-accent-light mb-1 uppercase tracking-wider">CSS generado</p>
            <CodeBlock language="css">{`.btn--primary { background: #6d28d9; color: white; }\n.btn--primary:hover { background: #5b21b6; }\n\n.btn--success { background: #10b981; color: white; }\n.btn--success:hover { background: #059669; }\n\n.btn--danger { background: #ef4444; color: white; }\n.btn--danger:hover { background: #dc2626; }`}</CodeBlock>
          </div>
        </div>
      </section>

      {/* ═══ 8. CONDICIONALES ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">8. Condicionales</h2>
        <CodeBlock language="scss">{`@mixin theme($mode) {
  @if $mode == dark {
    background: #1e1b2e;
    color: #e5e7eb;
  } @else if $mode == light {
    background: #ffffff;
    color: #1f2937;
  } @else {
    @warn "Modo '#{$mode}' no reconocido";
  }
}

body { @include theme(dark); }`}</CodeBlock>
      </section>

      {/* ═══ 9. MODULARIZACIÓN ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">9. Modularización con @use</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-3">
          Archivos con prefijo <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">_</code> (partials) que se importan con <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">@use</code>.
        </p>
        <CodeBlock language="scss">{`// _variables.scss
$primary: #6d28d9;
$font: 'Inter', sans-serif;

// _mixins.scss
@mixin flex-center { display: flex; justify-content: center; align-items: center; }

// main.scss
@use 'variables';
@use 'mixins';

.hero {
  color: variables.$primary;
  @include mixins.flex-center;
}`}</CodeBlock>
        <InfoBox type="info" className="mt-3">
          <code className="text-accent-light">@use</code> reemplaza a <code className="text-accent-light">@import</code> (deprecado). Crea un namespace automático.
        </InfoBox>
      </section>

      {/* ═══ RESUMEN ═══ */}
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Resumen</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs text-text-muted">Característica</th>
                <th className="text-left py-2 px-3 text-xs text-text-muted">Sintaxis</th>
                <th className="text-left py-2 px-3 text-xs text-text-muted">Ejemplo</th>
              </tr>
            </thead>
            <tbody className="text-text-muted">
              {[
                { feat: "Variables", syn: "$nombre: valor;", ex: "$primary: #6d28d9;" },
                { feat: "Nesting", syn: "parent { child { } }", ex: ".nav { a { color: white; } }" },
                { feat: "Mixins", syn: "@mixin / @include", ex: "@mixin flex-center { ... }" },
                { feat: "Funciones", syn: "@function / @return", ex: "@function rem($px) { ... }" },
                { feat: "Loops", syn: "@each / @for", ex: "@each $n, $c in $map { }" },
                { feat: "Condicionales", syn: "@if / @else", ex: "@if $dark { ... }" },
                { feat: "Partials", syn: "_archivo.scss", ex: "@use 'variables';" },
              ].map((r) => (
                <tr key={r.feat} className="border-b border-border/30">
                  <td className="py-2 px-3 font-semibold text-primary-light">{r.feat}</td>
                  <td className="py-2 px-3"><code className="text-xs text-accent-light">{r.syn}</code></td>
                  <td className="py-2 px-3"><code className="text-xs">{r.ex}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
