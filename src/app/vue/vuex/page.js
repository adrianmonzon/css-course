import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Vuex — Vue" };

export default function VuexPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Vuex</h1>
      <p className="text-text-muted mb-6 text-sm">Librería para manejar el <strong className="text-text">estado global</strong> (datos compartidos entre componentes).</p>

      <section className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Setup</h2>
          <CodeBlock language="javascript">
{`import { createStore } from 'vuex';

const store = createStore({
  state() {
    return { counter: 0 }
  }
});

app.use(store);
// Acceso: $store.state.counter`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Mutations</h2>
          <p className="text-sm text-text-muted mb-3">Lógica para modificar/mutar el state. Deben ser <strong className="text-text">síncronas</strong>.</p>
          <CodeBlock language="javascript">
{`// En el store
mutations: {
  increment(state) { state.counter++; }
}
// Invocar
this.$store.commit('increment');`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Getters</h2>
          <p className="text-sm text-text-muted mb-3">&quot;Computadas del store&quot;. Siempre retornan valor. Argumentos: state + opcionalmente otro getter.</p>
          <CodeBlock language="javascript">
{`// mapGetters en computed
...mapGetters(['finalCounter'])
...mapGetters({ finCount: 'finalCounter' })`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Actions</h2>
          <p className="text-sm text-text-muted mb-3">
            Intermediador entre mutations y componentes. Pueden contener código <strong className="text-text">asíncrono</strong>.
          </p>
          <CodeBlock language="javascript">
{`// Argumento: context + payload
actions: {
  increase(context, payload) {
    context.commit('increment');
  }
}
// Invocar
this.$store.dispatch('increase');`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Modules</h2>
          <p className="text-sm text-text-muted mb-3">Bloques para separar el store.</p>
          <CodeBlock language="javascript">
{`modules: { numbers: counterModule }

// Namespacing
// namespaced: true
this.$store.getters['numbers/whatever']
...mapGetters('numbers', ['whatever'])`}
          </CodeBlock>
        </div>
      </section>
    </div>
  );
}
