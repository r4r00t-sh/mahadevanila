import Link from "next/link";

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 py-20 text-center">
      <p>Manage bookings from the lookup page.</p>
      <Link href="/booking/" className="mt-4 inline-block underline">
        Manage booking
      </Link>
    </div>
  );
}
