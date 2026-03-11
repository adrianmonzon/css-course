import CodeBlock from "@/components/CodeBlock";
import InfoBox from "@/components/InfoBox";

export const metadata = { title: "Promesas — JavaScript" };

export default function PromisesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Promesas</h1>
      <InfoBox type="info">
        Similares a callbacks pero simplifican el proceso <strong>asíncrono</strong>.
        Estados: <code className="text-accent-light">pending</code>, <code className="text-accent-light">resolved</code>, <code className="text-accent-light">rejected</code>.
      </InfoBox>

      <section className="space-y-6 mt-6">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Declaración</h2>
          <CodeBlock language="javascript">
{`const myPromise = new Promise(function(resolve, reject) {
  // resolve y reject son callbacks
  if (success) resolve(data);
  else reject(error);
});`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">Invocación con then/catch</h2>
          <CodeBlock language="javascript">
{`myPromise
  .then(callbackResolve)
  .catch(callbackReject);`}
          </CodeBlock>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-primary-light">async / await</h2>
          <CodeBlock language="javascript">
{`async function fetchData() {
  try {
    const url = "http://api.example.com";
    const res = await fetch(url);
    const data = await res.json();
    return data.name;
  } catch (error) {
    console.error(error);
  }
}`}
          </CodeBlock>
          <InfoBox type="tip">
            También se puede manejar con <code className="text-accent-light">.then()</code> y <code className="text-accent-light">.catch()</code>.
          </InfoBox>
        </div>
      </section>
    </div>
  );
}
