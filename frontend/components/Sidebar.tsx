"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: "grid" },
  { name: "Savings Groups", href: "/groups", icon: "users" },
  { name: "Members", href: "/members", icon: "user" },
  { name: "Savings", href: "/savings", icon: "piggy" },
  { name: "Loans", href: "/loans", icon: "wallet" },
  { name: "Reports", href: "/reports", icon: "chart" },
];

function MenuIcon({ type }: { type: string }) {
  const common = {
    width: 21,
    height: 21,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "grid":
      return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>;
    case "users":
      return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "user":
      return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></svg>;
    case "piggy":
      return <svg {...common}><path d="M19 5c-2-2-5-2-8-1L7 6H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1l2 3h9l2-3h2a2 2 0 0 0 2-2V9l-3-4Z" /><path d="M14 9h.01M7 6 6 3M18 7l2-2" /><path d="M11 13v2" /></svg>;
    case "wallet":
      return <svg {...common}><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18M16 14h2" /><path d="M7 5V3h11" /></svg>;
    default:
      return <svg {...common}><path d="M3 3v18h18" /><path d="m7 14 4-4 4 4 6-7" /></svg>;
  }
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert("Logout failed: " + error.message);
      return;
    }
    router.replace("/login");
    router.refresh();
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col overflow-y-auto bg-slate-950 px-5 py-7 text-white shadow-xl md:flex">
      <Link href="/dashboard" className="mb-12 flex items-center gap-3 px-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-2xl">
          ðŸ’°
        </span>
        <span className="text-xl font-extrabold tracking-tight">
          Community<span className="text-emerald-400">Save</span>
        </span>
      </Link>

      <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
        Main Menu
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/40"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <MenuIcon type={item.icon} />
              <span>{item.name}</span>
              {active && <span className="ml-auto h-2 w-2 rounded-full bg-white" />}
            </Link>
          );
        })}
      </nav>

      <button type="button" onClick={handleLogout} className="mt-auto mb-5 flex w-full items-center gap-4 rounded-xl border border-red-500/30 bg-red-600/10 px-4 py-3.5 text-left text-sm font-semibold text-red-300 transition hover:bg-red-600 hover:text-white">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
        <span>Logout</span>
      </button>
      <div className="border-t border-slate-800 pt-6">
        <p className="px-3 text-xs font-medium text-slate-500">
          CommunitySave Management System
        </p>
      </div>
    </aside>
  );
}