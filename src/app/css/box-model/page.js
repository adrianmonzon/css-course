import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Box Model — CSS" };

export default function BoxModelPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Modelo de Caja</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Estructura</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            Cada elemento HTML (inline o block) es una caja con 4 capas:
          </p>
          <div className="flex justify-center">
            <div className="border-2 border-red-400/60 rounded-xl p-4 text-center text-xs">
              <span className="text-red-400">margin</span>
              <div className="border-2 border-yellow-400/60 rounded-lg p-4 mt-2">
                <span className="text-yellow-400">border</span>
                <div className="border-2 border-green-400/60 rounded-lg p-4 mt-2">
                  <span className="text-green-400">padding</span>
                  <div className="bg-primary/20 rounded-lg p-4 mt-2">
                    <span className="text-primary-light font-semibold">content</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">box-sizing</h2>
          <ul className="space-y-3 text-sm text-text-muted leading-relaxed">
            <li>
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">content-box</code> (default) — Width/height solo aplican al content. Padding y border se suman.
            </li>
            <li>
              <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">border-box</code> — Width/height incluyen padding y border. Mucho más intuitivo.
            </li>
          </ul>
          <CodeBlock language="css">
{`* {
  box-sizing: border-box;
}`}
          </CodeBlock>
          <p className="text-sm text-text-muted mt-2">
            Se aplica con el selector universal para que todos los elementos lo usen.
          </p>
        </div>
      </section>
    </div>
  );
}
