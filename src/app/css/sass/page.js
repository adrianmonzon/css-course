import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Sass — CSS" };

export default function SassPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">SASS</h1>
      <p className="text-text-muted mb-6 text-sm">Pre-procesador de CSS.</p>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">.sass vs .scss</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg bg-surface p-4">
              <code className="text-yellow-400 text-sm font-mono font-semibold">.sass</code>
              <p className="text-sm text-text-muted mt-2">Usa indentación, sin llaves ni punto y coma.</p>
            </div>
            <div className="rounded-lg bg-surface p-4">
              <code className="text-green-400 text-sm font-mono font-semibold">.scss</code>
              <p className="text-sm text-text-muted mt-2">Mantiene sintaxis CSS tradicional con llaves y punto y coma.</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Ventajas</h2>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">Selectores anidados</h3>
          <CodeBlock language="scss">
{`.card {
  &__title { font-size: 1.5rem; }
  &--disabled { opacity: 0.5; }
}`}
          </CodeBlock>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">Propiedades anidadas</h3>
          <CodeBlock language="scss">
{`.container {
  flex: {
    direction: column;
    wrap: nowrap;
  }
}`}
          </CodeBlock>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">Variables</h3>
          <CodeBlock language="scss">
{`$dark-green: #2A7432;
// Con operaciones: $dark-green + #111111`}
          </CodeBlock>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">Listas y Maps</h3>
          <CodeBlock language="scss">
{`$border-default: 0.05rem solid black;

$colors: (main: #267543, secondary: #2C9DD4);
color: map-get($colors, main);`}
          </CodeBlock>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">Partials</h3>
          <p className="text-sm text-text-muted">Ficheros con <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">_</code> para importar: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">_variables.scss</code></p>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">@extend</h3>
          <p className="text-sm text-text-muted">Heredar estilos de otra clase.</p>

          <h3 className="text-sm font-semibold text-text mt-4 mb-2">Mixins</h3>
          <CodeBlock language="scss">
{`@mixin nombre($arg: default) {
  font-size: $arg;
  @content; // contenido dinámico
}

.title {
  @include nombre(2rem) {
    color: red;
  }
}`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
