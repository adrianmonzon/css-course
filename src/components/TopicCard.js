import Link from "next/link";

export default function TopicCard({ title, description, href, icon }) {
  return (
    <Link
      href={href}
      className="group block rounded-xl border border-border bg-card p-5 transition-all hover:bg-card-hover hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex items-start gap-4">
        {icon && <span className="text-2xl mt-0.5">{icon}</span>}
        <div>
          <h3 className="font-semibold text-text group-hover:text-primary-light transition-colors">
            {title}
          </h3>
          {description && (
            <p className="mt-1.5 text-sm text-text-muted leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
