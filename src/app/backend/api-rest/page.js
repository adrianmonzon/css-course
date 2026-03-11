import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "API Rest — Backend" };

export default function ApiRestPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">API Rest</h1>
      <p className="text-text-muted mb-6 text-sm">Estilo de arquitectura para diseñar APIs. Opción más utilizada con HTTP.</p>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Métodos HTTP</h2>
          <div className="space-y-3">
            {[
              { method: "GET", safe: true, idempotent: true, color: "text-green-400" },
              { method: "POST", safe: false, idempotent: false, color: "text-yellow-400" },
              { method: "PUT", safe: false, idempotent: true, desc: "Modificar todo el recurso", color: "text-blue-400" },
              { method: "PATCH", safe: false, idempotent: false, desc: "Modificación parcial", color: "text-purple-400" },
              { method: "DELETE", safe: false, idempotent: true, color: "text-red-400" },
            ].map((m) => (
              <div key={m.method} className="flex items-start gap-3 rounded-lg bg-surface p-3">
                <code className={`${m.color} font-mono font-semibold text-sm w-16 shrink-0`}>{m.method}</code>
                <div className="flex gap-2 flex-wrap text-xs">
                  <span className={`px-2 py-0.5 rounded ${m.safe ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {m.safe ? "seguro" : "no seguro"}
                  </span>
                  <span className={`px-2 py-0.5 rounded ${m.idempotent ? "bg-blue-500/20 text-blue-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                    {m.idempotent ? "idempotente" : "no idempotente"}
                  </span>
                  {m.desc && <span className="text-text-muted">{m.desc}</span>}
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-text-muted mt-4">
            URIs <strong className="text-text">NO deben tener verbos</strong> (ej. NO <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">/pedidos/actualizarPedido/{"{id}"}</code>)
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Características</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• Sin estado (autenticación por tokens en cada petición)</li>
            <li>• Si se cumple todo = <strong className="text-text">RESTFUL</strong></li>
            <li>• Codificación JSON</li>
            <li>• Consumir: programáticamente o con Postman</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Códigos de respuesta</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            {[
              { range: "1xx", desc: "Informacional", color: "text-text-muted" },
              { range: "2xx", desc: "OK", color: "text-green-400" },
              { range: "3xx", desc: "Redirección", color: "text-blue-400" },
              { range: "4xx", desc: "Error cliente", color: "text-yellow-400" },
              { range: "5xx", desc: "Error servidor", color: "text-red-400" },
            ].map((c) => (
              <div key={c.range} className="rounded-lg bg-surface p-3 text-center">
                <span className={`font-mono font-bold ${c.color}`}>{c.range}</span>
                <p className="text-xs text-text-muted mt-1">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
