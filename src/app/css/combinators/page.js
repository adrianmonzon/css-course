import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Combinadores — CSS" };

const combinators = [
  {
    name: "Adjacent Sibling",
    selector: "h2 + p",
    description: "Cada elemento que vaya inmediatamente después del indicado recibirá los estilos.",
  },
  {
    name: "General Sibling",
    selector: "h2 ~ p",
    description: "Cada elemento que vaya después del indicado. No es necesario que vaya inmediatamente después, con estar al mismo nivel ya se aplican.",
  },
  {
    name: "Child",
    selector: "div > span",
    description: "Cada elemento que esté dentro (hijo directo) del indicado. Si el span está dentro de un article dentro del div, NO recibiría los estilos.",
  },
  {
    name: "Descendant",
    selector: "div p",
    description: "Cada elemento que esté dentro del indicado. No necesariamente hijo directo.",
  },
];

export default function CombinatorsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Combinadores</h1>

      <div className="grid gap-4">
        {combinators.map((c) => (
          <div key={c.name} className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-xl font-semibold text-primary-light">{c.name}</h2>
              <code className="text-accent-light bg-code-bg px-2.5 py-1 rounded-lg text-sm font-mono">
                {c.selector}
              </code>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">{c.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
