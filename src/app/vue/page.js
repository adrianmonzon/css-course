import TopicCard from "@/components/TopicCard";

export const metadata = { title: "Vue — desarrolloFront" };

const topics = [
  { title: "Básicos", description: "Interpolación, watchers, eventos, v-model, directivas", href: "/vue/basics" },
  { title: "Vue por detrás", description: "Proxies, reactividad, refs, Virtual DOM", href: "/vue/behind-vue" },
  { title: "Ciclo de vida", description: "created, mounted, updated, unmounted y más", href: "/vue/lifecycle" },
  { title: "Vuex", description: "State management: mutations, actions, getters, modules", href: "/vue/vuex" },
];

export default function VuePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Vue</h1>
      <p className="text-text-muted mb-8">
        Framework progresivo para construir interfaces de usuario.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>
    </div>
  );
}
