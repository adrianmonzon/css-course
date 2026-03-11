import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Responsive — CSS" };

export default function ResponsivePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Diseño Responsive</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Mobile First</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Desarrollamos primero enfocados en la pantalla de un móvil. Los usuarios ya suelen acceder desde móviles o tablets.
          </p>
          <InfoBox type="warning" title="BUG en Chrome">
            En Mobile view a veces hay que recargar al cambiar la vista.
          </InfoBox>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Media Queries</h2>
          <p className="text-sm text-text-muted mb-3">
            <strong className="text-text">Tope: ~600px (40rem)</strong> — A partir de ahí, pantalla de dispositivo superior.
          </p>
          <CodeBlock language="css">
{`@media (min-width: 40rem) {
  .product-overview h1 {
    font-size: 3rem;
  }
}`}
          </CodeBlock>
          <ul className="space-y-2 text-sm text-text-muted mt-4">
            <li>• Ordenadas de <strong className="text-text">menor a mayor</strong> valor en la hoja de estilos</li>
            <li>• En el código, colocarlas <strong className="text-text">abajo del todo</strong></li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Operadores lógicos</h2>
          <div className="space-y-4">
            <div>
              <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono font-semibold">and</code>
              <span className="text-sm text-text-muted ml-2">— Dos condiciones deben cumplirse</span>
              <CodeBlock language="css">{`@media (min-width: 40rem) and (orientation: landscape) { }`}</CodeBlock>
            </div>
            <div>
              <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono font-semibold">,</code>
              <span className="text-sm text-text-muted ml-2">— (OR) Una condición basta</span>
              <CodeBlock language="css">{`@media (min-width: 200rem), (orientation: portrait) { }`}</CodeBlock>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
