import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Vue por detrás" };

export default function BehindVuePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Vue por detrás</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Reactividad con Proxies</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            JavaScript no tiene reactividad nativa. Vue funciona mediante <strong className="text-text">Proxies</strong> para rastrear propiedades y reaccionar a cambios.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">refs</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Atributo para referenciar elementos HTML:{" "}
            <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">this.$refs.nombreEstablecido</code>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Virtual DOM</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Vue compara el nuevo Virtual DOM con el anterior y modifica el DOM real <strong className="text-text">solo con los cambios</strong> (reconciliación).
          </p>
        </div>
      </section>
    </div>
  );
}
