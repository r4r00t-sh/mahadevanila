import Link from "next/link";
import { adminPath } from "@/config/admin-path";

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <h1 className="font-display text-3xl text-forest-900">Sign in</h1>
      <p className="mt-3 text-forest-900/70">Use your team email and password to continue.</p>
      <Link href={adminPath("/login")} className="mt-6 inline-block underline">
        Back to sign in
      </Link>
    </div>
  );
}
