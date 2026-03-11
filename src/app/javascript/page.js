import TopicCard from "@/components/TopicCard";

export const metadata = { title: "JavaScript — desarrolloFront" };

const topics = [
  { title: "Básicos", description: "Variables (var/let/const), tipos, null vs undefined, síncrono y single thread", href: "/javascript/basics" },
  { title: "Convertir datos", description: "parseInt, parseFloat, toString", href: "/javascript/data-conversion" },
  { title: "Funciones", description: "Parámetros, argumentos, hoisting, callbacks", href: "/javascript/functions" },
  { title: "DOM", description: "Manipulación, navegación, createElement, defer/async", href: "/javascript/dom" },
  { title: "Eventos", description: "addEventListener, target, bubbling, delegación", href: "/javascript/events" },
  { title: "Promesas", description: "Promise, then/catch, async/await, fetch", href: "/javascript/promises" },
];

export default function JavaScriptPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">JavaScript</h1>
      <p className="text-text-muted mb-8">
        Lenguaje híbrido (interpretado + compilado). Síncrono y single thread con capacidades asíncronas.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>
    </div>
  );
}
