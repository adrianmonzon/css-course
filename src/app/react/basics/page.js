import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Básicos — React" };

export default function ReactBasicsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">React — Básicos</h1>
      <InfoBox type="info">
        Librería de Facebook para SPAs. Orientado a componentes funcionales con export. DOM Virtual → <strong>reconciliación</strong>.
      </InfoBox>

      <section className="space-y-6 mt-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Renderizado</h2>
          <CodeBlock language="javascript">
{`ReactDom.createRoot(document.getElementById('root'));
root.render(<App />);
// React permanece suscrito a cambios`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Crear proyecto</h2>
          <CodeBlock language="bash">
{`npx create-react-app example-name
npm start`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">JSX</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• Extensión de JS para React. Un único bloque (fragment).</li>
            <li>• JS entre <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"{ }"}</code></li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">className</code> en vez de <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">class</code></li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Props</h2>
          <CodeBlock language="jsx">
{`const Example = (props) => <div>{props.edad}</div>
// O desestructurado:
const Example = ({ edad }) => <div>{edad}</div>`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">React Router</h2>
          <CodeBlock language="bash">{`npm i react-router react-router-dom`}</CodeBlock>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed mt-3">
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">caseSensitive</code> — ya no existe <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">exact</code> (todas son exactas por defecto)</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">path=&quot;*&quot;</code> para 404</li>
            <li>• Rutas dinámicas: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/questions/:questionsId</code> con <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">useParams()</code></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
