"use client";
import { DemoAction } from "@/components/demo/demo-action";
import { mockMessages } from "@/mock";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Contact inbox</h1>
      <p className="mt-2 text-sm text-forest-900/60">Sample messages. Nothing is sent.</p>
      <ul className="mt-8 space-y-3">
        {mockMessages.map((m) => (
          <li key={m.id} className="rounded-2xl border border-forest-900/10 px-4 py-3">
            <p className="font-medium">{m.subject}{!m.isRead ? " · unread" : ""}</p>
            <p className="text-sm text-forest-900/65">{m.name} · {m.email}</p>
            <p className="mt-2 text-sm">{m.body}</p>
            <div className="mt-3"><DemoAction label="Mark read" /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
