import { MarkReadButton } from "@/components/admin/mark-read-button";
import { listMessages } from "@/lib/store/messages";
import { listWaitlist } from "@/lib/store/waitlist";

export default async function Page() {
  const [messages, waitlist] = await Promise.all([listMessages(), listWaitlist()]);
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Messages</h1>
      <p className="mt-2 text-sm text-forest-900/60">Contact form and waitlist requests from the website.</p>

      <h2 className="mt-8 font-display text-xl">Contact inbox</h2>
      {messages.length === 0 ? (
        <p className="mt-3 text-sm text-forest-900/55">No messages yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {messages.map((m) => (
            <li key={m.id} className="rounded-2xl border border-forest-900/10 px-4 py-3">
              <p className="font-medium">
                {m.subject}
                {!m.isRead ? " · unread" : ""}
              </p>
              <p className="text-sm text-forest-900/65">
                {m.name} · {m.email}
                {m.phone ? ` · ${m.phone}` : ""}
              </p>
              <p className="mt-2 text-sm">{m.body}</p>
              {!m.isRead && (
                <div className="mt-3">
                  <MarkReadButton id={m.id} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-10 font-display text-xl">Waitlist</h2>
      {waitlist.length === 0 ? (
        <p className="mt-3 text-sm text-forest-900/55">No waitlist requests yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {waitlist.map((entry) => (
            <li key={entry.id} className="rounded-2xl border border-forest-900/10 px-4 py-3">
              <p className="font-medium">
                {entry.checkIn} → {entry.checkOut}
              </p>
              <p className="text-sm text-forest-900/65">
                {entry.name} · {entry.email} · {entry.adults} adults
                {entry.children ? `, ${entry.children} children` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
