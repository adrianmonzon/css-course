import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Tema 9 — Accesibilidad (HTML semántico)" };

export default function Tema9Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 9 — Accesibilidad (HTML semántico)</h1>
      <p className="text-text-muted mb-6 text-sm">ARIA attributes, roles y HTML semántico para una web accesible.</p>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">HTML semántico</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Usar etiquetas que describan el contenido mejora la accesibilidad y el SEO.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { tag: "<header>", desc: "Cabecera de la página o sección" },
              { tag: "<nav>", desc: "Navegación principal" },
              { tag: "<main>", desc: "Contenido principal (único)" },
              { tag: "<article>", desc: "Contenido independiente" },
              { tag: "<section>", desc: "Sección temática" },
              { tag: "<aside>", desc: "Contenido complementario" },
              { tag: "<footer>", desc: "Pie de página" },
              { tag: "<figure>", desc: "Contenido multimedia con caption" },
            ].map((t) => (
              <div key={t.tag} className="flex gap-2 items-start">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0">{t.tag}</code>
                <span className="text-sm text-text-muted">{t.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Atributos ARIA</h2>
          <CodeBlock language="html">
{`<section role="region" aria-labelledby="activities-title">
  <h2 id="activities-title">Actividades del gimnasio</h2>
  
  <ul role="list" aria-label="Lista de actividades">
    <li role="listitem">
      <article aria-label="Yoga - Lunes 10:00">
        <h3>Yoga</h3>
        <p>Lunes 10:00 - Sala 1</p>
      </article>
    </li>
  </ul>
</section>`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Atributos ARIA importantes</h2>
          <div className="space-y-2">
            {[
              { attr: "role", desc: "Define el rol del elemento (navigation, banner, main, etc.)" },
              { attr: "aria-label", desc: "Etiqueta accesible cuando no hay texto visible" },
              { attr: "aria-labelledby", desc: "Referencia el ID de otro elemento como etiqueta" },
              { attr: "aria-describedby", desc: "Referencia descripción adicional" },
              { attr: "aria-hidden", desc: "Oculta el elemento de lectores de pantalla" },
              { attr: "aria-live", desc: "Anuncia cambios dinámicos (polite, assertive)" },
            ].map((a) => (
              <div key={a.attr} className="flex gap-3 items-start">
                <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono shrink-0">{a.attr}</code>
                <span className="text-sm text-text-muted">{a.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <InfoBox type="tip" title="Buena práctica">
          Siempre añadir <code className="text-accent-light">alt</code> a imágenes, usar headings en orden jerárquico (h1 → h2 → h3), y asegurar contraste de colores suficiente.
        </InfoBox>
      </section>
    </div>
  );
}
