import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Hooks — React" };

export default function HooksPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Hooks</h1>
      <InfoBox type="info">
        Permiten &quot;enganchar&quot; componentes funcionales. Comienzan por <code className="text-accent-light">use</code>. Se ejecutan 2 veces por StrictMode.
      </InfoBox>

      <section className="space-y-6 mt-6">
        {[
          {
            name: "useState()",
            desc: "Estado local del componente. setState es asíncrono.",
            code: `const [clicks, setClicks] = useState(0);`,
          },
          {
            name: "useEffect()",
            desc: "Efectos al montar. 1er arg: callback. 2do: array de dependencias (vacío = solo una vez, sin array = siempre).",
            code: `useEffect(() => {\n  fetchData();\n}, []); // [] = solo al montar`,
          },
          {
            name: "useNavigate()",
            desc: 'Navegación programática. Mejor usar Link to="/example".',
            code: `const navigate = useNavigate();\nnavigate("/lo-que-sea");`,
          },
          {
            name: "useContext()",
            desc: "Info no local. Crear context → Provider → consumir.",
            code: `const ctx = React.createContext();\n// <ctx.Provider value={...}>\nconst data = useContext(ctx);`,
          },
          {
            name: "useParams()",
            desc: "Obtener parámetros de ruta dinámica.",
            code: `// Ruta: /cuadrado/:id\nconst { id } = useParams();`,
          },
          {
            name: "useLocation()",
            desc: "Query params desde la URL.",
            code: `const location = useLocation();\nconst params = new URLSearchParams(location.search);\nparams.get("param");`,
          },
        ].map((hook) => (
          <div key={hook.name} className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-xl font-semibold mb-2 text-primary-light">{hook.name}</h2>
            <p className="text-sm text-text-muted mb-3">{hook.desc}</p>
            <CodeBlock language="jsx">{hook.code}</CodeBlock>
          </div>
        ))}

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Custom Hooks</h2>
          <p className="text-sm text-text-muted">
            Función con JS puro u otros hooks. <strong className="text-text">No devuelve JSX</strong> (si lo hace, sería un componente funcional).
          </p>
        </div>
      </section>
    </div>
  );
}
