import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Especificidad — CSS" };

export default function SpecificityPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Especificidad</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Jerarquía de selectores</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            La especificidad indica qué selectores tienen más jerarquía:
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            {["Inline styles", "ID", "Class", "Element"].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <span className="bg-primary/20 text-primary-light px-3 py-1.5 rounded-lg text-sm font-semibold">
                  {item}
                </span>
                {i < 3 && <span className="text-text-muted">&gt;</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Reglas</h2>
          <ul className="space-y-3 text-sm text-text-muted leading-relaxed">
            <li className="flex gap-2">
              <span className="text-primary-light mt-1">•</span>
              Si se aplica <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">font-family</code> a una clase <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.title</code>, prevalece sobre la del selector de etiqueta <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">h4</code>
            </li>
            <li className="flex gap-2">
              <span className="text-primary-light mt-1">•</span>
              Un <strong className="text-text">ID</strong> prevalece sobre una clase
            </li>
            <li className="flex gap-2">
              <span className="text-primary-light mt-1">•</span>
              La herencia tiene baja especificidad. <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">inherit</code> fuerza herencia de estilos del padre.
            </li>
          </ul>
        </div>

        <InfoBox type="tip" title="Buena práctica">
          Para estilizar, mejor usar las clases. Los IDs tienen usos más específicos.
        </InfoBox>
      </section>
    </div>
  );
}
