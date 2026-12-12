"use client";
export default function Page() {
  const items = ["Hero photos", "Hut copy", "Meal menus", "Getting here map", "Legal pages", "WhatsApp number"];
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Content checklist</h1>
      <ul className="mt-8 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-xl border border-forest-900/10 px-4 py-3">
            <input type="checkbox" defaultChecked={item !== "Meal menus"} readOnly />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
