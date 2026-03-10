import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Funciones — JavaScript" };

export default function FunctionsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Funciones</h1>
      <InfoBox type="info">Las funciones en JavaScript son <strong>objetos</strong>.</InfoBox>

      <section className="space-y-6 mt-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Parámetros vs Argumentos</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <strong className="text-text">Parámetros:</strong> variables al CREAR la función. Pueden tener valor por defecto.</li>
            <li>• <strong className="text-text">Argumentos:</strong> valor al LLAMAR la función. Ausentes = undefined.</li>
          </ul>
          <CodeBlock language="javascript">
{`function example(number = 3, secondNumber) {
  console.log(number, secondNumber);
}
// El array 'arguments' da acceso a todos los argumentos`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Métodos vs Funciones</h2>
          <p className="text-sm text-text-muted">
            Un <strong className="text-text">método</strong> es una función almacenada dentro de un objeto.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Hoisting</h2>
          <p className="text-sm text-text-muted">
            Las funciones declaradas se &quot;elevan&quot; y pueden ser invocadas antes de su declaración en el código.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Callbacks</h2>
          <p className="text-sm text-text-muted mb-3">
            Función que se pasa como argumento a otra función.
          </p>
          <CodeBlock language="javascript">
{`array.forEach((item) => console.log(item));
array.map((item) => item * 2);`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
