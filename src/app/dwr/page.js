import TopicCard from "@/components/TopicCard";

export const metadata = { title: "DWR — Desarrollo Web Responsive" };

const temas = [
  { title: "Tema 1 — Unidades CSS y Responsive", description: "px, rem, em, media queries — resumen teórico", href: "/dwr/tema-1", icon: "📏" },
  { title: "Tema 2 — Media Queries", description: "6 playgrounds: screen/print, width px/rem, orientation, rangos, especificidad", href: "/dwr/tema-2", icon: "📐" },
  { title: "Tema 3 — Flexbox", description: "8 playgrounds: contenedor flex, item flex, demo, webs completas", href: "/dwr/tema-3", icon: "📦" },
  { title: "Tema 4 — CSS Grid", description: "3 playgrounds: Grid vs Flexbox, layout interactivo, web ActivaFit", href: "/dwr/tema-4", icon: "🔲" },
  { title: "Tema 5 — Grid Responsive", description: "Playground simulador responsive con media queries + grid", href: "/dwr/tema-5", icon: "📱" },
  { title: "Tema 6 — Bootstrap", description: "2 playgrounds: grid 12 columnas y landing NexoStudio", href: "/dwr/tema-6", icon: "🅱️" },
  { title: "Tema 7 — Tailwind CSS", description: "3 playgrounds: intro, guía profunda y landing completa", href: "/dwr/tema-7", icon: "🌊" },
  { title: "Tema 8 — SASS/SCSS", description: "Guía interactiva completa: variables, nesting, mixins, bucles", href: "/dwr/tema-8", icon: "💎" },
  { title: "Tema 9 — Accesibilidad (HTML)", description: "ARIA attributes, roles, HTML semántico — resumen teórico", href: "/dwr/tema-9", icon: "♿" },
  { title: "Tema 10 — Accesibilidad (Forms)", description: "label, fieldset, aria-required — resumen teórico", href: "/dwr/tema-10", icon: "📝" },
  { title: "Repaso Final Interactivo", description: "Resumen de los 10 temas del curso", href: "/dwr/repaso", icon: "🎮" },
];

export default function DwrPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">
        DWR — Desarrollo Web Responsive
      </h1>
      <p className="text-text-muted mb-2">
        Material del Máster Universitario en Diseño y Desarrollo de la Interfaz de Usuario Web — UNIR.
      </p>
      <p className="text-sm text-text-muted mb-8">
        10 temas sobre responsive design, frameworks CSS y accesibilidad, con ejemplos del dominio de un gimnasio/fitness.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {temas.map((tema) => (
          <TopicCard key={tema.href} {...tema} />
        ))}
      </div>
    </div>
  );
}
