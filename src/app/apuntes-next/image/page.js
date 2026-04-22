import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Image Component — Next.js" };

export default function ImagePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Componente Image de Next.js vs HTML {"<img>"}</h1>

      <section className="space-y-6">

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">¿Qué es el componente Image?</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <strong>Ubicación:</strong> <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">app/ui/invoices/table.tsx</code>
          </p>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Next.js proporciona un componente <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Image>"}</code> optimizado que reemplaza al elemento HTML <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<img>"}</code> estándar. Es una evolución que trae múltiples mejoras de rendimiento y funcionalidad.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">🖼️ Diferencias principales</h3>

          <h4 className="font-semibold text-sm mb-1 text-text">1. HTML img normal:</h4>
          <CodeBlock language="html">{`<img 
  src="/customers/avatar.png" 
  alt="Customer avatar"
  width="32"
  height="32"
/>`}</CodeBlock>

          <h4 className="font-semibold text-sm mb-1 text-text">2. Next.js Image component:</h4>
          <CodeBlock language="tsx">{`import Image from 'next/image';

<Image
  src="/customers/avatar.png"
  alt="Customer avatar"
  width={32}
  height={32}
/>`}</CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">⚡ Ventajas de usar Image</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-text font-semibold bg-surface">Característica</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">{"<img>"} normal</th>
                  <th className="text-left p-3 text-text font-semibold bg-surface">{"<Image>"} de Next.js</th>
                </tr>
              </thead>
              <tbody className="text-text-muted">
                <tr className="border-b border-border"><td className="p-3 font-medium">Optimización automática</td><td className="p-3">❌ No</td><td className="p-3">✅ Sí, convierte a WebP, avif</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Carga responsiva</td><td className="p-3">❌ Carga toda la imagen</td><td className="p-3">✅ Carga diferentes tamaños según el dispositivo</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Lazy loading automático (carga solo cuando la imagen se ve en pantalla)</td><td className="p-3">❌ Necesita JavaScript</td><td className="p-3">✅ Nativo, no necesita JS</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Prevención de Layout Shift</td><td className="p-3">❌ Puede desplazar el contenido</td><td className="p-3">✅ Requiere width/height para evitar cambios</td></tr>
                <tr className="border-b border-border"><td className="p-3 font-medium">Caché automático</td><td className="p-3">❌ Gestión manual</td><td className="p-3">✅ Integrada en Next.js</td></tr>
                <tr><td className="p-3 font-medium">Blur placeholder</td><td className="p-3">❌ No disponible</td><td className="p-3">✅ Opción <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">blurDataURL</code> para efecto blur</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">🎯 Ejemplo práctico con propiedades</h2>
          <CodeBlock language="tsx">{`import Image from 'next/image';

export default function CustomerAvatar({ imageUrl, name }) {
  return (
    <Image
      src={imageUrl}
      alt={\`Avatar de \${name}\`}
      width={40}
      height={40}
      className="rounded-full"
      priority={false}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,..."
    />
  );
}`}</CodeBlock>

          <h3 className="text-lg font-semibold mb-2 text-primary-light">📋 Propiedades importantes de Image</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-text-muted mb-3">
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">src</code></strong> — Ruta de la imagen (puede ser URL externa)</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">alt</code></strong> — Texto alternativo (obligatorio para accesibilidad)</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">width</code> y <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">height</code></strong> — Dimensiones obligatorias (previenen Layout Shift)</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">priority</code></strong> — Si es <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">true</code>, carga la imagen antes que otras (útil para imágenes {'"above the fold"'})</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">placeholder</code></strong> — Puede ser <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{'"blur"'}</code> o <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{'"empty"'}</code> para mostrar algo mientras carga</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">quality</code></strong> — Calidad de la imagen (1-100), por defecto 75</li>
            <li><strong><code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">fill</code></strong> — Alterna a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">true</code> si quieres que ocupe un contenedor padre</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">⚠️ Cuándo usar cada uno</h2>
          <InfoBox type="info" title="Usa <Image> de Next.js cuando:">
            <ul className="list-disc list-inside space-y-1 mt-1">
              <li>Necesitas optimización automática</li>
              <li>La imagen aparece en múltiples páginas</li>
              <li>Quieres mejorar el Core Web Vitals (LCP, CLS)</li>
              <li>Trabajas con imágenes en formatos antiguos (JPG, PNG)</li>
            </ul>
          </InfoBox>

          <InfoBox type="warning" title="Puedes usar <img> cuando:">
            <ul className="list-disc list-inside space-y-1 mt-1">
              <li>Necesitas un SVG (no necesita optimización)</li>
              <li>Es una imagen dinámica generada en tiempo real</li>
              <li>Requieres máxima flexibilidad sin restricciones de Next.js</li>
            </ul>
          </InfoBox>

          <InfoBox type="tip" title="Recomendación:">
            Prefiere siempre <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<Image>"}</code> en Next.js. Es mejor para el rendimiento y está optimizado automáticamente. Solo usa <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">{"<img>"}</code> cuando tengas una razón específica.
          </InfoBox>
        </div>

      </section>
    </div>
  );
}
