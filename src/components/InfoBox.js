export default function InfoBox({ type = "info", title, children }) {
  const styles = {
    info: "border-primary/40 bg-primary/5",
    warning: "border-yellow-500/40 bg-yellow-500/5",
    tip: "border-accent/40 bg-accent/5",
    danger: "border-red-500/40 bg-red-500/5",
  };

  const icons = {
    info: "💡",
    warning: "⚠️",
    tip: "✅",
    danger: "🚫",
  };

  return (
    <div className={`my-4 rounded-xl border ${styles[type]} p-4`}>
      <div className="flex items-start gap-3">
        <span className="text-lg mt-0.5">{icons[type]}</span>
        <div>
          {title && <p className="font-semibold text-sm mb-1">{title}</p>}
          <div className="text-sm text-text-muted leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
