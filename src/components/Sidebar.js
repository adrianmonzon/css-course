"use client";

import Link from "next/link";
import { useState } from "react";

const sections = [
  {
    title: "HTML",
    href: "/html",
    icon: "🌐",
    children: [],
  },
  {
    title: "CSS",
    href: "/css",
    icon: "🎨",
    children: [
      { title: "Selectores", href: "/css/selectors" },
      { title: "Especificidad", href: "/css/specificity" },
      { title: "Combinadores", href: "/css/combinators" },
      { title: "Box Model", href: "/css/box-model" },
      { title: "Display", href: "/css/display" },
      { title: "Position", href: "/css/position" },
      { title: "Margen", href: "/css/margin" },
      { title: "Background", href: "/css/background" },
      { title: "Pseudo", href: "/css/pseudo" },
      { title: "Flexbox", href: "/css/flexbox" },
      { title: "Grid", href: "/css/grid" },
      { title: "Responsive", href: "/css/responsive" },
      { title: "Unidades", href: "/css/units" },
      { title: "Variables", href: "/css/variables" },
      { title: "Sass", href: "/css/sass" },
      { title: "Imágenes", href: "/css/images" },
      { title: "Propiedades", href: "/css/properties" },
      { title: "Footer", href: "/css/footer" },
      { title: "Recursos", href: "/css/resources" },
    ],
  },
  {
    title: "JavaScript",
    href: "/javascript",
    icon: "⚡",
    children: [
      { title: "Básicos", href: "/javascript/basics" },
      { title: "Convertir datos", href: "/javascript/data-conversion" },
      { title: "Funciones", href: "/javascript/functions" },
      { title: "DOM", href: "/javascript/dom" },
      { title: "Eventos", href: "/javascript/events" },
      { title: "Promesas", href: "/javascript/promises" },
    ],
  },
  {
    title: "Vue",
    href: "/vue",
    icon: "💚",
    children: [
      { title: "Básicos", href: "/vue/basics" },
      { title: "Vue por detrás", href: "/vue/behind-vue" },
      { title: "Ciclo de vida", href: "/vue/lifecycle" },
      { title: "Vuex", href: "/vue/vuex" },
    ],
  },
  {
    title: "React",
    href: "/react",
    icon: "⚛️",
    children: [
      { title: "Básicos", href: "/react/basics" },
      { title: "Hooks", href: "/react/hooks" },
    ],
  },
  {
    title: "Backend",
    href: "/backend",
    icon: "🖥️",
    children: [
      { title: "API Rest", href: "/backend/api-rest" },
      { title: "Sistemas", href: "/backend/systems" },
      { title: "Java", href: "/backend/java" },
      { title: "Spring", href: "/backend/spring" },
    ],
  },
  {
    title: "DWR",
    href: "/dwr",
    icon: "📱",
    children: [
      { title: "Tema 1 — Unidades CSS", href: "/dwr/tema-1" },
      { title: "Tema 2 — Media Queries", href: "/dwr/tema-2" },
      { title: "Tema 3 — Flexbox", href: "/dwr/tema-3" },
      { title: "Tema 4 — CSS Grid", href: "/dwr/tema-4" },
      { title: "Tema 5 — Grid Responsive", href: "/dwr/tema-5" },
      { title: "Tema 6 — Bootstrap", href: "/dwr/tema-6" },
      { title: "Tema 7 — Tailwind", href: "/dwr/tema-7" },
      { title: "Tema 8 — SASS/SCSS", href: "/dwr/tema-8" },
      { title: "Tema 9 — Accesibilidad", href: "/dwr/tema-9" },
      { title: "Tema 10 — Formularios", href: "/dwr/tema-10" },
      { title: "Repaso Final", href: "/dwr/repaso" },
    ],
  },
  {
    title: "Next.js",
    href: "/apuntes-next",
    icon: "▲",
    children: [
      { title: "Estilos", href: "/apuntes-next/estilos" },
      { title: "Image Component", href: "/apuntes-next/image" },
      { title: "Routing", href: "/apuntes-next/routing" },
      { title: "Navegación", href: "/apuntes-next/navegacion" },
      { title: "Hooks", href: "/apuntes-next/hooks" },
      { title: "Code Splitting", href: "/apuntes-next/code-splitting" },
      { title: "Base de Datos", href: "/apuntes-next/database" },
      { title: "Fetching de Datos", href: "/apuntes-next/fetching" },
    ],
  },
];

export default function Sidebar() {
  const [openSection, setOpenSection] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSection = (title) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 rounded-lg bg-primary p-2 text-white lg:hidden"
        aria-label="Toggle menu"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMobileOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-72 overflow-y-auto border-r border-border bg-surface-light transition-transform lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          <Link href="/" className="block" onClick={() => setIsMobileOpen(false)}>
            <h1 className="text-xl font-bold text-primary-light">
              desarrolloFront
            </h1>
            <p className="text-xs text-text-muted mt-1">Plataforma educativa</p>
          </Link>
        </div>

        <nav className="px-3 pb-6">
          {sections.map((section) => (
            <div key={section.title} className="mb-1">
              {section.children.length > 0 ? (
                <>
                  <button
                    onClick={() => toggleSection(section.title)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-text hover:bg-surface-lighter transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span>{section.icon}</span>
                      <span>{section.title}</span>
                    </span>
                    <svg
                      className={`h-4 w-4 text-text-muted transition-transform ${
                        openSection === section.title ? "rotate-90" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {openSection === section.title && (
                    <div className="ml-5 mt-1 space-y-0.5 border-l border-border pl-4">
                      <Link
                        href={section.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="block rounded-md px-3 py-1.5 text-xs font-semibold text-primary-light hover:bg-surface-lighter transition-colors"
                      >
                        Resumen
                      </Link>
                      {section.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsMobileOpen(false)}
                          className="block rounded-md px-3 py-1.5 text-xs text-text-muted hover:text-text hover:bg-surface-lighter transition-colors"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={section.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text hover:bg-surface-lighter transition-colors"
                >
                  <span>{section.icon}</span>
                  <span>{section.title}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
