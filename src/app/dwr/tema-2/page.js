import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Tema 2 — Media Queries" };

export default function Tema2Page() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tema 2 — Media Queries</h1>
      <p className="text-text-muted mb-8 text-sm">
        Mobile-first responsive design con <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">@media</code>. Breakpoints, operadores lógicos y buenas prácticas.
      </p>

      {/* ═══ 1. SCREEN VS PRINT ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">1. @media screen vs @media print</h2>
        <p className="text-sm text-text-muted mb-4">
          Los <strong>media types</strong> aplican estilos según el medio de salida:
          <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded mx-1">screen</code> para pantallas,
          <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded mx-1">print</code> para impresión.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-blue-400 mb-2">🖥️ @media screen</h3>
            <CodeBlock language="css">{`@media screen {\n  .nav { display: flex; }\n  .sidebar { display: block; }\n}`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border border-border">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">🖨️ @media print</h3>
            <CodeBlock language="css">{`@media print {\n  .nav, .sidebar, .btn { display: none; }\n  body { font-size: 12pt; color: black; }\n  a { text-decoration: underline; }\n}`}</CodeBlock>
          </div>
        </div>
        <InfoBox type="tip" title="Pruébalo">
          Pulsa <kbd className="bg-surface px-1.5 py-0.5 rounded text-xs border border-border">Ctrl+P</kbd> en el navegador para ver la vista de impresión.
        </InfoBox>
      </section>

      {/* ═══ 2. BREAKPOINTS PX (anti-patrón) ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">2. Breakpoints con px</h2>
        <p className="text-sm text-text-muted mb-4">
          Enfoque Mobile-first con <code className="text-accent-light bg-code-bg px-1 py-0.5 rounded">min-width</code> en píxeles. Simple pero tiene problemas de accesibilidad.
        </p>
        <div className="flex gap-3 mb-4">
          {[
            { label: "Móvil", bp: "< 768px", icon: "📱", color: "border-green-500" },
            { label: "Tablet", bp: "768–1023px", icon: "📱", color: "border-blue-500" },
            { label: "Desktop", bp: "≥ 1024px", icon: "🖥️", color: "border-purple-500" },
          ].map((d) => (
            <div key={d.label} className={`flex-1 rounded-lg bg-surface p-3 border-2 ${d.color} text-center`}>
              <span className="text-2xl">{d.icon}</span>
              <p className="text-sm font-semibold text-text-muted mt-1">{d.label}</p>
              <p className="text-xs text-text-muted">{d.bp}</p>
            </div>
          ))}
        </div>
        <CodeBlock language="css">{`/* 🔴 Problema: px en breakpoints y font-size */
body { font-size: 10px; } /* No respeta preferencias del usuario */

@media (min-width: 768px) {
  .layout { flex-direction: row; }
}
@media (min-width: 1024px) {
  .layout { max-width: 1200px; margin: 0 auto; }
}`}</CodeBlock>
        <InfoBox type="warning" title="Problema">
          Usar <code className="text-accent-light">px</code> en breakpoints impide que el layout se adapte cuando el usuario aumenta su fuente base.
        </InfoBox>
      </section>

      {/* ═══ 3. BREAKPOINTS REM ✅ ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">3. Breakpoints con rem ✅</h2>
        <p className="text-sm text-text-muted mb-4">
          Mismo concepto con unidades relativas. Los breakpoints se adaptan si el usuario cambia su font-size.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border-2 border-red-500/50">
            <h3 className="text-sm font-bold text-red-400 mb-2">❌ Con px</h3>
            <CodeBlock language="css">{`body { font-size: 10px; }\n@media (min-width: 768px) { ... }\n@media (min-width: 1024px) { ... }`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border-2 border-green-500/50">
            <h3 className="text-sm font-bold text-green-400 mb-2">✅ Con rem</h3>
            <CodeBlock language="css">{`body { font-size: 100%; }\n@media (min-width: 48em) { ... }  /* ≈768px */\n@media (min-width: 64em) { ... }  /* ≈1024px */`}</CodeBlock>
          </div>
        </div>
        <div className="rounded-lg bg-surface p-4 border border-border">
          <h3 className="text-sm font-bold text-accent-light mb-2">Equivalencias</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { rem: "30em", px: "480px" },
              { rem: "48em", px: "768px" },
              { rem: "64em", px: "1024px" },
              { rem: "90em", px: "1440px" },
            ].map((e) => (
              <div key={e.rem} className="text-center rounded bg-card p-2 border border-border">
                <code className="text-accent-light text-sm">{e.rem}</code>
                <p className="text-xs text-text-muted mt-1">≈ {e.px}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4. ORIENTATION ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">4. Orientation</h2>
        <p className="text-sm text-text-muted mb-4">
          Detectar si el viewport es más ancho que alto (landscape) o viceversa (portrait).
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border border-border text-center">
            <div className="w-20 h-32 mx-auto rounded-lg border-2 border-amber-500/50 bg-card flex items-center justify-center text-xs text-text-muted mb-2">Alto</div>
            <p className="text-sm font-semibold text-amber-400">Portrait</p>
          </div>
          <div className="rounded-lg bg-surface p-4 border border-border text-center">
            <div className="w-32 h-20 mx-auto rounded-lg border-2 border-blue-500/50 bg-card flex items-center justify-center text-xs text-text-muted mb-2">Ancho</div>
            <p className="text-sm font-semibold text-blue-400">Landscape</p>
          </div>
        </div>
        <CodeBlock language="css">{`@media (orientation: portrait) {
  .gallery { grid-template-columns: 1fr; }
}
@media (orientation: landscape) {
  .gallery { grid-template-columns: repeat(3, 1fr); }
}`}</CodeBlock>
      </section>

      {/* ═══ 5. RANGOS SOLAPADOS ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">5. Rangos solapados</h2>
        <p className="text-sm text-text-muted mb-4">
          Si dos media queries coinciden a la vez, gana la que aparezca <strong>después</strong> en el código (misma especificidad).
        </p>
        <div className="rounded-lg bg-surface p-4 border border-border mb-4">
          <p className="text-xs font-bold text-text-muted mb-3 uppercase tracking-wider">Visualización:</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted w-32">min-width: 600px</span>
              <div className="flex-1 h-5 rounded bg-blue-500/20 relative"><div className="absolute left-[40%] right-0 top-0 bottom-0 rounded bg-blue-500/50"></div></div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted w-32">max-width: 768px</span>
              <div className="flex-1 h-5 rounded bg-red-500/20 relative"><div className="absolute left-0 right-[40%] top-0 bottom-0 rounded bg-red-500/50"></div></div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-400 w-32">⚠️ Solapamiento</span>
              <div className="flex-1 h-5 rounded relative"><div className="absolute left-[40%] right-[40%] top-0 bottom-0 rounded bg-yellow-500/30 border border-yellow-500"></div></div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-lg bg-surface p-4 border-2 border-red-500/50">
            <h3 className="text-sm font-bold text-red-400 mb-2">⚠️ Con solapamiento</h3>
            <CodeBlock language="css">{`@media (min-width: 600px) {\n  .box { background: blue; }\n}\n@media (max-width: 768px) {\n  .box { background: red; }\n}`}</CodeBlock>
          </div>
          <div className="rounded-lg bg-surface p-4 border-2 border-green-500/50">
            <h3 className="text-sm font-bold text-green-400 mb-2">✅ Sin solapamiento</h3>
            <CodeBlock language="css">{`@media (min-width: 769px) {\n  .box { background: blue; }\n}\n@media (max-width: 768px) {\n  .box { background: red; }\n}`}</CodeBlock>
          </div>
        </div>
        <InfoBox type="tip" title="Consejo">
          Usa siempre Mobile-first solo con <code className="text-accent-light">min-width</code> de menor a mayor para evitar solapamientos.
        </InfoBox>
      </section>

      {/* ═══ 6. ESPECIFICIDAD ═══ */}
      <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">6. Especificidad en Media Queries</h2>
        <p className="text-sm text-text-muted mb-4">
          Las media queries <strong>no aumentan la especificidad</strong>. Si dos selectores son iguales, gana el último en el código.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs text-text-muted">Selector</th>
                <th className="text-left py-2 px-3 text-xs text-text-muted">Especificidad</th>
                <th className="text-left py-2 px-3 text-xs text-text-muted">Nota</th>
              </tr>
            </thead>
            <tbody className="text-text-muted">
              {[
                { sel: "p", spec: "0-0-1", note: "Elemento" },
                { sel: ".box", spec: "0-1-0", note: "Clase > Elemento" },
                { sel: "#main", spec: "1-0-0", note: "ID > Clase" },
                { sel: "style=\"...\"", spec: "1-0-0-0", note: "Inline > todo" },
                { sel: "!important", spec: "∞", note: "Gana siempre" },
              ].map((r) => (
                <tr key={r.sel} className="border-b border-border/30">
                  <td className="py-2 px-3"><code className="text-xs text-accent-light">{r.sel}</code></td>
                  <td className="py-2 px-3"><code className="text-xs">{r.spec}</code></td>
                  <td className="py-2 px-3 text-xs">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock language="css">{`/* Especificidad: 0-1-0 */
.box { background: red; }

/* Misma especificidad, pero al ir después, gana */
@media (min-width: 768px) {
  .box { background: green; }
}
/* La media query NO añade especificidad extra */`}</CodeBlock>
        <InfoBox type="info">
          Cascada CSS: 1º !important → 2º Especificidad → 3º Orden en el código. Las media queries solo afectan al orden.
        </InfoBox>
      </section>

      {/* ═══ 7. RESUMEN ═══ */}
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4 text-primary-light">Resumen: Enfoque Mobile First</h2>
        <div className="space-y-2 mb-4">
          {[
            { bp: "576px / 36em", device: "Móvil grande" },
            { bp: "768px / 48em", device: "Tablet" },
            { bp: "992px / 62em", device: "Desktop" },
            { bp: "1200px / 75em", device: "Desktop grande" },
            { bp: "1400px / 87.5em", device: "Extra grande" },
          ].map((b) => (
            <div key={b.bp} className="flex items-center gap-3">
              <code className="text-accent-light bg-code-bg px-2 py-0.5 rounded text-sm font-mono w-36 text-center">{b.bp}</code>
              <span className="text-sm text-text-muted">{b.device}</span>
            </div>
          ))}
        </div>
        <CodeBlock language="css">{`/* Estilos base (móvil) */
.card { display: flex; flex-direction: column; padding: 1rem; }

/* Tablet */
@media (min-width: 48em) {
  .card { flex-direction: row; padding: 2rem; }
}

/* Desktop */
@media (min-width: 62em) {
  .card { max-width: 1200px; margin: 0 auto; }
}`}</CodeBlock>
        <InfoBox type="tip" title="Regla de oro">
          Siempre de menor a mayor <code className="text-accent-light">min-width</code>. La última regla que coincida gana.
        </InfoBox>
      </section>
    </div>
  );
}
