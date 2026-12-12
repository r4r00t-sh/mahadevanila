/** Shows the `?error=` / `?saved=` message an admin server action redirected back with. */
export function FormNotice({ error, saved }: { error?: string | string[]; saved?: string | string[] }) {
  const message = Array.isArray(error) ? error[0] : error;
  const ok = Array.isArray(saved) ? saved[0] : saved;
  if (message) {
    return (
      <p role="alert" className="mb-6 rounded-xl bg-clay-500/10 px-4 py-3 text-sm text-clay-600">
        {message}
      </p>
    );
  }
  if (ok) {
    return (
      <p role="status" className="mb-6 rounded-xl bg-moss-500/15 px-4 py-3 text-sm text-forest-700">
        {ok}
      </p>
    );
  }
  return null;
}
