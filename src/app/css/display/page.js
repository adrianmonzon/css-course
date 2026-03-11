import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Display — CSS" };

export default function DisplayPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Display</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Valores principales</h2>
          <div className="space-y-4">
            {[
              { name: "block", desc: "Uno encima del otro. Ocupan 100% del ancho por defecto." },
              { name: "inline", desc: "Uno al lado del otro. No se les puede aplicar márgenes superior ni inferior. No respetan width/height. Ocupan el ancho de su contenido." },
              { name: "inline-block", desc: "Mezcla. Uno al lado del otro pero SÍ aceptan márgenes, padding, width y height." },
            ].map((item) => (
              <div key={item.name} className="flex gap-3">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0 h-fit">
                  {item.name}
                </code>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">display: none vs visibility: hidden</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg bg-surface p-4">
              <code className="text-red-400 text-sm font-mono">display: none;</code>
              <p className="text-sm text-text-muted mt-2">Elimina del document flow. Otros elementos ocupan su lugar.</p>
            </div>
            <div className="rounded-lg bg-surface p-4">
              <code className="text-yellow-400 text-sm font-mono">visibility: hidden;</code>
              <p className="text-sm text-text-muted mt-2">Solo invisible, pero mantiene su espacio en el document flow.</p>
            </div>
          </div>
        </div>

        <InfoBox type="tip">
          Se puede crear un header con logo y nav usando{" "}
          <code className="text-accent-light">display: inline-block;</code> +{" "}
          <code className="text-accent-light">vertical-align: middle;</code>
        </InfoBox>
      </section>
    </div>
  );
}
