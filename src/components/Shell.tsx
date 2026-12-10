import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import type { Role } from "@/data/mock";
import { clearSession, readSession, roleProfile } from "@/lib/session";

export type NavItem = { slug: string; label: string };

export const navConfig: Record<Role, NavItem[]> = {
  student: [
    { slug: "overview", label: "Overview" },
    { slug: "profile", label: "Profile" },
    { slug: "room", label: "Room Details" },
    { slug: "outpass", label: "Apply Outpass" },
    { slug: "status", label: "Outpass Status" },
    { slug: "complaints", label: "Complaints" },
    { slug: "mess", label: "Mess Menu" },
    { slug: "feedback", label: "Mess Feedback" },
    { slug: "notices", label: "Notices" },
    { slug: "rules", label: "Hostel Rules" },
    { slug: "contacts", label: "Emergency" },
  ],
  warden: [
    { slug: "overview", label: "Overview" },
    { slug: "students", label: "Students" },
    { slug: "rooms", label: "Rooms" },
    { slug: "outpass", label: "Outpass" },
    { slug: "complaints", label: "Complaints" },
    { slug: "notices", label: "Notices" },
    { slug: "mess", label: "Mess" },
    { slug: "reports", label: "Reports" },
  ],
  admin: [
    { slug: "overview", label: "Overview" },
    { slug: "students", label: "Manage Students" },
    { slug: "wardens", label: "Manage Wardens" },
    { slug: "rooms", label: "Manage Rooms" },
    { slug: "hostels", label: "Manage Hostels" },
    { slug: "fees", label: "Fee Management" },
    { slug: "reports", label: "Reports" },
    { slug: "settings", label: "System Settings" },
  ],
};

export function Shell({
  role,
  section,
  children,
}: {
  role: Role;
  section: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const profile = roleProfile[role];

  useEffect(() => {
    const s = readSession();
    if (!s || s.role !== role) {
      navigate({ to: "/", replace: true });
      return;
    }
    setReady(true);
  }, [role, navigate]);

  const items = navConfig[role] ?? [];

  return (
    <div className="min-h-screen bg-ink text-phos flex">
      <aside
        className={`${
          open ? "fixed inset-y-0 left-0 z-40 flex" : "hidden md:flex"
        } w-60 shrink-0 border-r border-line bg-panel scan flex-col`}
      >
        <div className="px-5 py-4 border-b border-line">
          <div className="text-[11px] uppercase tracking-[0.25em] text-mut">Hostel</div>
          <div className="text-lg font-medium tracking-tight">CAMPUS OS</div>
        </div>
        <div className="px-3 py-2 border-b border-line flex items-center gap-2">
          <span className="size-6 grid place-items-center rounded-md bg-phos/10 text-phos text-xs">
            {profile.initial}
          </span>
          <div className="leading-tight">
            <div className="text-sm">{profile.name}</div>
            <div className="text-[11px] text-mut">{profile.sub}</div>
          </div>
        </div>
        <nav className="p-3 space-y-0.5 text-sm overflow-y-auto">
          {items.map((it) => (
            <Link
              key={it.slug}
              to="/$role/$section"
              params={{ role, section: it.slug }}
              onClick={() => setOpen(false)}
              className={`block px-2 py-1.5 rounded-md transition-colors ${
                it.slug === section ? "bg-phos/10 text-phos" : "text-mut hover:text-phos"
              }`}
            >
              {it.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-3 text-[11px] text-mut border-t border-line">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-phos" /> system online
          </div>
          <div className="mt-1">v2.4 · uptime 99.98%</div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 shrink-0 border-b border-line bg-panel/60 flex items-center gap-4 px-4 md:px-6">
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden h-8 w-8 grid place-items-center rounded-md border border-line text-mut hover:text-phos"
            aria-label="Toggle navigation"
          >
            ≡
          </button>
          <div className="text-sm truncate">
            <span className="text-mut">hostel/{role}</span>
            <span className="text-line mx-2">/</span>
            <span className="text-phos">{section}</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 text-xs text-mut border border-line rounded-md px-3 py-1.5 w-56">
              <span>search</span>
              <span className="text-phos">|</span>
            </div>
            <button
              onClick={() => {
                clearSession();
                navigate({ to: "/", replace: true });
              }}
              className="h-8 px-3 text-sm rounded-md border border-line text-mut hover:text-phos transition-colors"
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="max-w-[1400px]">{ready ? children : <Booting />}</div>
        </main>
      </div>
    </div>
  );
}

function Booting() {
  return <div className="text-sm text-mut">authenticating session…</div>;
}
