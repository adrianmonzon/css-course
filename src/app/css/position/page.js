import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Position — CSS" };

export default function PositionPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Position</h1>

      <section className="space-y-6">
        <InfoBox type="info">
          Por defecto: <code className="text-accent-light">position: static;</code>. Con{" "}
          <code className="text-accent-light">fixed</code> o <code className="text-accent-light">absolute</code>, el elemento
          deja de existir en el Document Flow (pasa a ser inline-block). Se puede aplicar a inline, block e inline-block.
        </InfoBox>

        <div className="grid gap-4">
          {[
            { name: "static", color: "text-text-muted", desc: "Valor por defecto. Sin posicionamiento especial." },
            { name: "fixed", color: "text-red-400", desc: "Posición FIJA. Al hacer scroll no se mueve. Va de la mano con el viewport." },
            { name: "absolute", color: "text-yellow-400", desc: "Sin padre posicionado → referencia es html. Con padre position: relative; → referencia es ese padre." },
            { name: "relative", color: "text-green-400", desc: "SÍ SIGUE en el Document Flow. Los siguientes elementos no suben a ocupar su espacio." },
            { name: "sticky", color: "text-blue-400", desc: "Fijo en viewport hasta que el scroll llega al final del contenido de su padre. Hay que añadir top/bottom/right/left." },
          ].map((item) => (
            <div key={item.name} className="rounded-xl border border-border bg-card p-5">
              <code className={`${item.color} text-lg font-mono font-semibold`}>{item.name}</code>
              <p className="text-sm text-text-muted mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">z-index</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• Default: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">auto</code> / <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">0</code></li>
            <li>• <strong className="text-text">SOLO AFECTA</strong> a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">position</code> ≠ <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">static</code> y a elementos flexbox</li>
            <li>• Mayor que 0 = por encima; Menor que 0 = por detrás</li>
            <li>• Con <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">position: fixed;</code> los elementos siguientes ocupan el espacio del fijado. Usar <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">z-index: -1;</code> para mandarlo detrás.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
