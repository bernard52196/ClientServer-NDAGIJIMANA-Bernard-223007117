import Link from "next/link";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 px-4 py-8"><div className="pointer-events-none absolute inset-0 -z-10 bg-[url('/communitysave-hero.png')] bg-contain bg-center bg-no-repeat opacity-25" />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/80 bg-white/95 p-6 text-center shadow-2xl backdrop-blur-sm sm:p-8">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
          💰
        </div>

        <h1 className="text-3xl font-extrabold text-green-700">
          CommunitySave
        </h1>

        <p className="mt-2 text-sm font-medium text-gray-600">
          Community Savings Group Manager
        </p>

        <div className="my-7">
          <h2 className="text-2xl font-bold text-gray-900">
            Save Together. Grow Together.
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            Manage your savings groups, members, contributions, and loans
            easily in one secure platform.
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href="/login"
            className="block w-full rounded-lg bg-green-700 py-3.5 font-bold text-white shadow-sm transition hover:bg-green-800"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="block w-full rounded-lg border-2 border-green-700 py-3 font-bold text-green-700 transition hover:bg-green-50"
          >
            Sign Up
          </Link>
        </div>

        <div className="mt-7 border-t border-gray-200 pt-5">
          <p className="text-xs font-semibold text-gray-700">
            Developed by Bernard Ndagijimana
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Registration Number: 223007117
          </p>
          <p className="mt-3 text-xs text-gray-500">
            © 2026 CommunitySave. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
