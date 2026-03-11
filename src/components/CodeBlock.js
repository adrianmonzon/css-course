export default function CodeBlock({ children, language = "" }) {
  return (
    <div className="my-4 rounded-xl overflow-hidden border border-border">
      {language && (
        <div className="bg-surface-lighter px-4 py-1.5 text-xs font-mono text-text-muted">
          {language}
        </div>
      )}
      <pre className="bg-code-bg p-4 overflow-x-auto">
        <code className="text-sm font-mono text-accent-light leading-relaxed">
          {children}
        </code>
      </pre>
    </div>
  );
}
