export const metadata = { title: "Ciclo de vida — Vue" };

const hooks = [
  { name: "beforeCreate()", desc: "Vue no inicializada, nada en pantalla", color: "text-text-muted" },
  { name: "created()", desc: "Inicializada internamente, NO montada, nada en pantalla", color: "text-yellow-400" },
  { name: "beforeMount()", desc: "Justo antes de montarse", color: "text-yellow-400" },
  { name: "mounted()", desc: "En pantalla. Inicializada, datos procesados, template compilada", color: "text-green-400" },
  { name: "beforeUpdate()", desc: "Antes de aceptar cambio, NO visible aún", color: "text-blue-400" },
  { name: "updated()", desc: "Tras validarse, cambios visibles", color: "text-blue-400" },
  { name: "beforeUnmount()", desc: "Antes de desmontar (app.unmount())", color: "text-red-400" },
  { name: "unmounted()", desc: "Después de desmontarse", color: "text-red-400" },
];

export default function LifecyclePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Ciclo de vida</h1>
      <div className="space-y-3">
        {hooks.map((hook, i) => (
          <div key={hook.name} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-lighter text-sm font-bold text-primary-light shrink-0">
              {i + 1}
            </div>
            <div>
              <code className={`${hook.color} font-mono font-semibold`}>{hook.name}</code>
              <p className="text-sm text-text-muted mt-1">{hook.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
