import CodeBlock from "@/components/CodeBlock";

export const metadata = { title: "Java — Backend" };

export default function JavaPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Java</h1>
      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Controller — Swagger</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-3">
            Notaciones para documentación:
          </p>
          <CodeBlock language="java">
{`@Tag(name = "Usuarios")
@Operation(summary = "Obtener usuario")
@ApiResponse(responseCode = "200")
@Parameter(description = "ID del usuario")`}
          </CodeBlock>
          <p className="text-sm text-text-muted mt-3">
            Ver documentación: <code className="text-accent-light bg-code-bg px-1.5 py-0.5 rounded">localhost:XXXX/swagger-ui/index.html</code>
          </p>
          <p className="text-sm text-text-muted mt-1">Se pueden ejecutar llamadas contra la BdD desde Swagger.</p>
        </div>
      </section>
    </div>
  );
}
