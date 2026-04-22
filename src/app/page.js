import TopicCard from "@/components/TopicCard";

export default function Home() {
  const sections = [
    {
      title: "HTML",
      description: "Metadatos, estructura, importación de recursos",
      href: "/html",
      icon: "🌐",
    },
    {
      title: "CSS",
      description:
        "Selectores, Flexbox, Grid, Position, Responsive, Variables, Sass y más",
      href: "/css",
      icon: "🎨",
    },
    {
      title: "JavaScript",
      description: "Variables, funciones, DOM, eventos, promesas y asincronía",
      href: "/javascript",
      icon: "⚡",
    },
    {
      title: "Vue",
      description: "Interpolación, directivas, ciclo de vida, Vuex",
      href: "/vue",
      icon: "💚",
    },
    {
      title: "React",
      description: "Componentes, JSX, Router, Hooks (useState, useEffect...)",
      href: "/react",
      icon: "⚛️",
    },
    {
      title: "Backend",
      description: "API Rest, sistemas distribuidos, Java, Spring",
      href: "/backend",
      icon: "🖥️",
    },
    {
      title: "DWR — Desarrollo Web Responsive",
      description:
        "Unidades CSS, media queries, Flexbox, Grid, Bootstrap, Tailwind, SASS, accesibilidad",
      href: "/dwr",
      icon: "📱",
    },
    {
      title: "Next.js",
      description:
        "Estilos, componentes, layouts, routing, hooks, base de datos, Vercel",
      href: "/apuntes-next",
      icon: "▲",
    },
  ];

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-text mb-3">
          desarrollo<span className="text-primary-light">Front</span>
        </h1>
        <p className="text-lg text-text-muted max-w-2xl">
          Plataforma educativa de desarrollo web. Notas, ejemplos y ejercicios
          de HTML, CSS, JavaScript, frameworks y backend.
        </p>
        <div className="mt-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary-light border border-primary/20">
          Incluye material del Máster DWR — UNIR
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <TopicCard key={section.href} {...section} />
        ))}
      </div>
    </div>
  );
}
