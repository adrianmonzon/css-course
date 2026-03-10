import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Sistemas — Backend" };

export default function SystemsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Sistemas centralizados y distribuidos</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Sistema centralizado (&quot;monolito&quot;)</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">Todo en una ubicación. No es mala opción (ej. apps de escritorio).</p>
          <ul className="space-y-2 text-sm text-text-muted">
            <li>• Cambio afecta a todas las capas</li>
            <li>• Solo escalado vertical</li>
            <li>• Puntos únicos de fallo</li>
          </ul>
          <div className="mt-4 rounded-lg bg-surface p-4">
            <p className="text-sm font-semibold text-text mb-2">MVC</p>
            <ul className="space-y-1 text-sm text-text-muted">
              <li>• <strong className="text-text">Modelo:</strong> datos / BdD</li>
              <li>• <strong className="text-text">Vista:</strong> interfaz de usuario</li>
              <li>• <strong className="text-text">Controlador:</strong> intermediador / dispatcher / gestión roles</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Sistema distribuido</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">Capas separadas físicamente, conectadas por red.</p>
          <ul className="space-y-2 text-sm text-text-muted mb-4">
            <li>• Comunicación: SOAP, REST (síncrona), Colas/Topics (asíncrona)</li>
            <li>• Concurrencia/paralelismo real</li>
            <li>• Escalabilidad horizontal y vertical</li>
            <li>• Independencia de hardware</li>
          </ul>

          <h3 className="text-sm font-semibold text-text mb-3">Patrones:</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { name: "Cliente-Servidor", desc: "2 nodos, servicios web / APIs REST, síncrono" },
              { name: "Editor-Suscriptor", desc: "N editores → N suscriptores (topics), asíncrono" },
              { name: "Microservicios", desc: "Servicio especializado, independiente, expone su API" },
            ].map((p) => (
              <div key={p.name} className="rounded-lg bg-surface p-3">
                <p className="text-sm font-semibold text-primary-light">{p.name}</p>
                <p className="text-xs text-text-muted mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
