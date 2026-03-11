import TopicCard from "@/components/TopicCard";

export const metadata = { title: "CSS — desarrolloFront" };

const topics = [
  { title: "Selectores", description: "Clases, IDs y !important", href: "/css/selectors" },
  { title: "Especificidad", description: "Jerarquía de selectores: inline > ID > class > element", href: "/css/specificity" },
  { title: "Combinadores", description: "Adjacent, general sibling, child, descendant", href: "/css/combinators" },
  { title: "Box Model", description: "Content, padding, border, margin y box-sizing", href: "/css/box-model" },
  { title: "Display", description: "block, inline, inline-block, none vs hidden", href: "/css/display" },
  { title: "Position", description: "static, relative, absolute, fixed, sticky, z-index", href: "/css/position" },
  { title: "Margen", description: "Margin collapsing, auto, text-align", href: "/css/margin" },
  { title: "Background", description: "size, repeat, position, cover vs contain", href: "/css/background" },
  { title: "Pseudo", description: "Pseudo-clases (:focus, :active, :not) y pseudo-elementos (::after)", href: "/css/pseudo" },
  { title: "Flexbox", description: "Contenedor flex, items, justify, align, grow, shrink", href: "/css/flexbox" },
  { title: "Grid", description: "Template, areas, auto-fill, auto-fit, layout", href: "/css/grid" },
  { title: "Responsive", description: "Mobile first, media queries, operadores lógicos", href: "/css/responsive" },
  { title: "Unidades", description: "%, em, rem, vh, vw y cuándo usar cada una", href: "/css/units" },
  { title: "Variables", description: "Custom properties con :root y var()", href: "/css/variables" },
  { title: "Sass", description: "Nesting, variables, mixins, extends, partials", href: "/css/sass" },
  { title: "Imágenes", description: "Estilos y layout de imágenes", href: "/css/images" },
  { title: "Propiedades", description: "float, clear y otros trucos", href: "/css/properties" },
  { title: "Footer", description: "Cómo situar correctamente el footer", href: "/css/footer" },
  { title: "Recursos", description: "Herramientas útiles como caniuse.com", href: "/css/resources" },
];

export default function CssPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">CSS</h1>
      <p className="text-text-muted mb-8">
        Cascading Style Sheets — 19 temas de estilos, layout y responsive design.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>
    </div>
  );
}
