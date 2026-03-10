import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Margen — CSS" };

export default function MarginPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Margen</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Márgenes por defecto</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            El navegador establece márgenes por defecto en algunas etiquetas (body, ul, etc.). Hay que tenerlo en cuenta.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Margin collapsing</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Cuando dos márgenes verticales se tocan, se colapsan: solo se aplica el mayor de los dos.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">margin: auto vs text-align: center</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">text-align: center;</code> — Funciona en elementos en bloque para centrar su contenido inline</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">margin: 0 auto;</code> — Es un &quot;hack&quot;, requiere tipo block + medida absoluta (ej. width: 200px)</li>
          </ul>
          <InfoBox type="tip">
            Hoy en día la mejor opción es <strong>Flexbox</strong> para centrar elementos.
          </InfoBox>
        </div>
      </section>
    </div>
  );
}
