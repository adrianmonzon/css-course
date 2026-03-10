import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Repaso Final — DWR" };

export default function RepasoPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Repaso Final Interactivo</h1>
      <p className="text-text-muted mb-6 text-sm">
        Playground interactivo que cubre los 10 temas del curso DWR.
      </p>

      <InfoBox type="info" title="Material original">
        El repaso final interactivo con controles en vivo (sliders, dropdowns, simuladores de viewport) está disponible en la carpeta{" "}
        <code className="text-accent-light">_legacy</code> del proyecto original DWR-GLOBAL, en{" "}
        <code className="text-accent-light">Temas-Repaso-Final/</code>.
      </InfoBox>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-primary-light">Resumen por tema</h2>
        {[
          { tema: 1, title: "Unidades CSS", summary: "px, rem, em — comparación de tamaños con slider interactivo" },
          { tema: 2, title: "Media Queries", summary: "Simulador de ancho de viewport para ver breakpoints" },
          { tema: 3, title: "Flexbox", summary: "Controles de direction, justify, align, wrap y gap" },
          { tema: 4, title: "CSS Grid", summary: "Control de template-columns y gap en tiempo real" },
          { tema: 5, title: "Grid Responsive", summary: "Simulador mobile/tablet/desktop" },
          { tema: 6, title: "Bootstrap Grid", summary: "Grid de 12 columnas con slider de breakpoints" },
          { tema: 7, title: "Tailwind CSS", summary: "Grid utility-first con slider responsive" },
          { tema: 8, title: "SASS/SCSS", summary: "Ejemplo de variables y mixins (estático)" },
          { tema: 9, title: "Accesibilidad (HTML)", summary: "Formulario con validación ARIA en vivo" },
          { tema: 10, title: "Accesibilidad (Forms)", summary: "Formulario accesible completo con validación" },
        ].map((t) => (
          <div key={t.tema} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary-light shrink-0">
              {t.tema}
            </div>
            <div>
              <p className="font-semibold text-sm text-text">{t.title}</p>
              <p className="text-sm text-text-muted mt-0.5">{t.summary}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
