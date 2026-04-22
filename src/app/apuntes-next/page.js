import TopicCard from "@/components/TopicCard";

export const metadata = { title: "Next.js — desarrolloFront" };

const topics = [
  { title: "Estilos", description: "CSS global, CSS Modules y Google Fonts en Next.js", href: "/apuntes-next/estilos" },
  { title: "Image Component", description: "Componente Image optimizado vs HTML <img>", href: "/apuntes-next/image" },
  { title: "Routing", description: "File-based routing, subrutas y layouts anidados", href: "/apuntes-next/routing" },
  { title: "Navegación", description: "Componente Link y navegación del lado del cliente", href: "/apuntes-next/navegacion" },
  { title: "Hooks", description: "usePathname, Server Components vs Client Components", href: "/apuntes-next/hooks" },
  { title: "Code Splitting", description: "División automática de código por ruta", href: "/apuntes-next/code-splitting" },
  { title: "Base de Datos", description: "Crear BD en Vercel, variables de entorno y seed", href: "/apuntes-next/database" },
  { title: "Fetching de Datos", description: "Server Components, loading states, streaming y Suspense", href: "/apuntes-next/fetching" },
];

export default function ApuntesNextPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Next.js</h1>
      <p className="text-text-muted mb-8">
        Comentarios del Código — Explicaciones. Documento que responde a las preguntas e instrucciones encontradas en los comentarios del código.
      </p>

      <div className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">📌 Resumen — Reglas Clave</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-text font-semibold bg-surface rounded-tl-lg">Regla</th>
                <th className="text-left p-3 text-text font-semibold bg-surface rounded-tr-lg">Descripción</th>
              </tr>
            </thead>
            <tbody className="text-text-muted">
              <tr className="border-b border-border"><td className="p-3 font-medium">CSS Global en Layout</td><td className="p-3">✅ Se importa en <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/layout.tsx</code></td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">CSS Global en otros archivos</td><td className="p-3">✅ También es posible (aunque mejor centralizarlo en Layout)</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">CSS Modules</td><td className="p-3">✅ Se usan en componentes específicos (<code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.module.css</code>)</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">Tailwind/Inline</td><td className="p-3">✅ Se usan directamente en componentes</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">Google Fonts</td><td className="p-3">✅ Se importan desde <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">next/font/google</code> con autocomplete automático</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">Componente Image</td><td className="p-3">✅ Prefiere <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Image>"}</code> sobre <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<img>"}</code> para mejor rendimiento</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">File-based Routing</td><td className="p-3">✅ La estructura de carpetas = rutas URL automáticas</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">Subrutas</td><td className="p-3">✅ Crea rutas anidadas escribiendo <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">carpeta/page.tsx</code> al crear archivo</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-medium">Layouts anidados</td><td className="p-3">✅ Cada carpeta puede tener su propio <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">layout.tsx</code> que se aplica a sus subrutas</td></tr>
              <tr><td className="p-3 font-medium">Navegación interna</td><td className="p-3">✅ Usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Link>"}</code> de Next.js, no <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<a>"}</code> tradicional</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>
    </div>
  );
}
