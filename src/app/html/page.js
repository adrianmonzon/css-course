import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "HTML — desarrolloFront" };

export default function HtmlPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">HTML</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Metadatos</h2>
          <ul className="space-y-2 text-text-muted text-sm leading-relaxed">
            <li>
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">charset UTF-8</code> — Permite tildes, eñes, caracteres especiales, etc.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Importar CSS</h2>
          <p className="text-sm text-text-muted mb-3">
            Enlazar una hoja de estilos externa desde el <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">head</code>:
          </p>
          <CodeBlock language="html">
{`<link rel="stylesheet" type="text/css" href="styles.css">`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Importar Script</h2>
          <p className="text-sm text-text-muted mb-3">
            Colocar justo antes del cierre de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">&lt;/body&gt;</code> (o en head si es crítico):
          </p>
          <CodeBlock language="html">
{`<script src="script.js"></script>`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
