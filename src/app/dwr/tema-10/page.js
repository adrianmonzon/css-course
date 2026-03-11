import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Tema 10 — Accesibilidad (Formularios)" };

export default function Tema10Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 10 — Accesibilidad (Formularios)</h1>
      <p className="text-text-muted mb-6 text-sm">Formularios accesibles con label, fieldset, legend y atributos ARIA.</p>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">label for</h2>
          <p className="text-sm text-text-muted mb-3">
            Siempre asociar cada input con su label mediante el atributo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">for</code>.
          </p>
          <CodeBlock language="html">
{`<label for="nombre">Nombre completo</label>
<input type="text" id="nombre" name="nombre" required>`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">fieldset y legend</h2>
          <p className="text-sm text-text-muted mb-3">Agrupa campos relacionados con contexto semántico.</p>
          <CodeBlock language="html">
{`<fieldset>
  <legend>Datos personales</legend>
  
  <label for="nombre">Nombre</label>
  <input type="text" id="nombre" required>
  
  <label for="email">Email</label>
  <input type="email" id="email" required>
</fieldset>`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Atributos ARIA en formularios</h2>
          <CodeBlock language="html">
{`<form aria-label="Reserva de actividad">
  <div>
    <label for="actividad">Actividad</label>
    <select id="actividad" aria-required="true">
      <option value="">Selecciona...</option>
      <option value="yoga">Yoga</option>
      <option value="pilates">Pilates</option>
    </select>
  </div>

  <div>
    <label for="fecha">Fecha</label>
    <input type="date" id="fecha" 
           aria-required="true"
           aria-describedby="fecha-help">
    <span id="fecha-help" class="help-text">
      Selecciona una fecha disponible
    </span>
  </div>

  <div role="alert" aria-live="polite" id="form-errors">
    <!-- Errores de validación aparecen aquí -->
  </div>

  <button type="submit">Reservar</button>
</form>`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Checklist de accesibilidad en formularios</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li className="flex gap-2"><span className="text-accent">✓</span> Todos los inputs tienen label asociado</li>
            <li className="flex gap-2"><span className="text-accent">✓</span> Campos requeridos marcados con aria-required</li>
            <li className="flex gap-2"><span className="text-accent">✓</span> Campos relacionados agrupados en fieldset</li>
            <li className="flex gap-2"><span className="text-accent">✓</span> Mensajes de error con role=&quot;alert&quot;</li>
            <li className="flex gap-2"><span className="text-accent">✓</span> Navegable solo con teclado (Tab y Enter)</li>
            <li className="flex gap-2"><span className="text-accent">✓</span> Estados focus visibles</li>
          </ul>
        </div>

        <InfoBox type="tip">
          Usar <code className="text-accent-light">aria-invalid=&quot;true&quot;</code> junto con <code className="text-accent-light">aria-describedby</code> para indicar errores de validación de forma accesible.
        </InfoBox>
      </section>
    </div>
  );
}
