import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Footer — CSS" };

export default function FooterPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Cómo situar correctamente el Footer</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Manera moderna: Grid</h2>
          <CodeBlock language="css">
{`.container {
  display: grid;
  grid-template-rows: 2.5rem auto 8rem;
}`}
          </CodeBlock>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Manera tradicional</h2>
          <CodeBlock language="css">
{`main {
  min-height: calc(100vh - 3.5rem - 8rem);
  /* 100vh - altura nav - altura footer */
}`}
          </CodeBlock>
          <p className="text-sm text-text-muted mt-3">
            Tener cuidado con márgenes adicionales (sustituir por padding).
          </p>
        </div>
      </section>
    </div>
  );
}
