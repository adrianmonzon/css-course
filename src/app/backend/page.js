import TopicCard from "@/components/TopicCard";

export const metadata = { title: "Backend — desarrolloFront" };

const topics = [
  { title: "API Rest", description: "Métodos HTTP, URIs, códigos de error, RESTFUL", href: "/backend/api-rest" },
  { title: "Sistemas centralizados y distribuidos", description: "Monolito, MVC, cliente-servidor, microservicios", href: "/backend/systems" },
  { title: "Java", description: "Controllers, Swagger, anotaciones", href: "/backend/java" },
  { title: "Spring", description: "Spring Boot, Initializr, estructura, Beans, pom.xml", href: "/backend/spring" },
];

export default function BackendPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Backend</h1>
      <p className="text-text-muted mb-8">
        Arquitectura de APIs, sistemas distribuidos y desarrollo con Java/Spring.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>
    </div>
  );
}
