import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Variables — CSS" };

export default function VariablesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Variables CSS</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Custom Properties</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            El pseudo-elemento <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">:root</code> hace
            referencia a toda la hoja de estilos. Se definen las variables ahí y se usan con{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">var()</code>.
          </p>
          <CodeBlock language="css">
{`:root {
  --my-color: #2A7DB5;
}

.title {
  color: var(--my-color);
}`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
