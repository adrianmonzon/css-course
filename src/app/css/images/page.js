export const metadata = { title: "Imágenes — CSS" };

export default function ImagesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Imágenes</h1>
      <div className="rounded-xl border border-border bg-card p-6">
        <p className="text-sm text-text-muted leading-relaxed">
          Las imágenes en CSS se pueden estilizar con testimonial layouts, object-fit, border-radius y más.
          Consulta los ejemplos en la carpeta <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">_legacy</code> para ver demos interactivas de estilos de imagen.
        </p>
      </div>
    </div>
  );
}
