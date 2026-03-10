import TopicCard from "@/components/TopicCard";

export const metadata = { title: "React — desarrolloFront" };

const topics = [
  { title: "Básicos", description: "Componentes, JSX, props, React Router", href: "/react/basics" },
  { title: "Hooks", description: "useState, useEffect, useNavigate, useContext, custom hooks", href: "/react/hooks" },
];

export default function ReactPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">React</h1>
      <p className="text-text-muted mb-8">
        Librería de Facebook para SPAs. Componentes funcionales y DOM virtual.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>
    </div>
  );
}
