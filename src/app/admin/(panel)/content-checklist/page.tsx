export default function Page() {
  const items = [
    "Set public phone, WhatsApp and email in environment variables",
    "Add bank / UPI details before asking guests to transfer",
    "Confirm map coordinates for the estate and 4x4 base point",
    "Confirm published hut and add-on rates",
  ];
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Launch checklist</h1>
      <ul className="mt-8 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item} className="rounded-xl border border-forest-900/10 px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
