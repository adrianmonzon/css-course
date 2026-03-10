import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Convertir datos — JavaScript" };

export default function DataConversionPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Convertir datos</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">String a Number</h2>
          <CodeBlock language="javascript">
{`parseInt('100')    // Sin decimales → 100
parseFloat('100.5') // Con decimales → 100.5`}
          </CodeBlock>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Number a String</h2>
          <CodeBlock language="javascript">
{`(100).toString()  // "100"`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
