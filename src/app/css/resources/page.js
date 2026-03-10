export const metadata = { title: "Recursos — CSS" };

export default function ResourcesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Recursos útiles</h1>
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Compatibilidad de navegadores</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          Web para ver compatibilidad de propiedades CSS o funciones JS con diferentes navegadores:
        </p>
        <a
          href="https://caniuse.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary-light border border-primary/20 hover:bg-primary/20 transition-colors"
        >
          🔗 caniuse.com
        </a>
      </div>
    </div>
  );
}
