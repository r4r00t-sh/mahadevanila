import { mockPromos } from "@/mock";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Promo codes</h1>
      {mockPromos.length === 0 ? (
        <p className="mt-8 text-sm text-forest-900/55">No promo codes are active.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {mockPromos.map((p) => (
            <li key={p.id} className="rounded-2xl border border-forest-900/10 px-4 py-3 font-mono">
              {p.code}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
