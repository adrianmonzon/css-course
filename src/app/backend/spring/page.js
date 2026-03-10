import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Spring — Backend" };

export default function SpringPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Spring</h1>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Comenzar proyecto</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            <a href="https://start.spring.io" target="_blank" className="text-primary-light hover:underline">Spring Initializr (start.spring.io)</a> con Maven, Java, Spring Boot (no Snapshot).
          </p>
          <p className="text-sm font-semibold text-text mb-2">Dependencies recomendadas:</p>
          <div className="flex flex-wrap gap-2">
            {["Spring Web", "Spring Data JPA", "Lombok", "Spring Boot DevTools", "H2 Database"].map((d) => (
              <span key={d} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary-light border border-primary/20">
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Estructura</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">src/main/java/group.name/NombreApplication</code> — clase principal (@SpringBootApplication)</li>
            <li>• Levanta servidor <strong className="text-text">Tomcat embebido</strong></li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">application.properties</code> → renombrar a <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">.yml</code> para sintaxis más limpia</li>
            <li>• <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">pom.xml</code> — configuración de la aplicación</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Arrancar</h2>
          <CodeBlock language="bash">{`mvn clean package`}</CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Conceptos</h2>
          <ul className="space-y-2 text-sm text-text-muted leading-relaxed">
            <li>• <strong className="text-text">Beans:</strong> objetos gestionados por Spring</li>
            <li>• <strong className="text-text">Context:</strong> contenedor de beans</li>
            <li>• <strong className="text-text">Scopes:</strong> Singleton (por defecto)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
