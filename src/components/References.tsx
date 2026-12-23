import type { Reference } from "@/lib/procedures";

export default function References({ items }: { items: Reference[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-12 border-t border-cream-dark pt-6">
      <h2 className="text-lg font-bold text-text font-[family-name:var(--font-heading)]">References</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-600">
        {items.map((r) => (
          <li key={r.url}>
            {r.text}{" "}
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">
              PubMed
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
