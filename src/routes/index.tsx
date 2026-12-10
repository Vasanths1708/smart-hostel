import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import type { Role } from "@/data/mock";
import { roleProfile, saveSession } from "@/lib/session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Hostel — Campus OS Console Login" },
      {
        name: "description",
        content:
          "Sign in to Smart Hostel Campus OS as a student, warden, or admin to manage outpasses, rooms, complaints, mess and fees.",
      },
      { property: "og:title", content: "Smart Hostel — Campus OS Console Login" },
      {
        property: "og:description",
        content:
          "Role-based hostel management console for students, wardens and administrators.",
      },
    ],
  }),
  component: Login,
});

const roles: { key: Role; label: string; idLabel: string; sample: string }[] = [
  { key: "student", label: "Student", idLabel: "Roll number", sample: "CSE-2214" },
  { key: "warden", label: "Warden", idLabel: "Warden ID", sample: "WRD-0021" },
  { key: "admin", label: "Admin", idLabel: "Admin ID", sample: "ADM-0001" },
];

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("student");
  const active = roles.find((r) => r.key === role)!;
  const [id, setId] = useState(active.sample);

  function pick(next: Role) {
    setRole(next);
    setId(roles.find((r) => r.key === next)!.sample);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    saveSession({ role, id, name: roleProfile[role].name });
    navigate({ to: "/$role/$section", params: { role, section: "overview" } });
  }

  return (
    <div className="min-h-screen bg-ink text-phos flex">
      <aside className="hidden lg:flex w-80 shrink-0 border-r border-line bg-panel scan flex-col justify-between p-6">
        <div>
          <div className="text-[11px] uppercase tracking-[0.25em] text-mut">Hostel</div>
          <div className="text-lg font-medium tracking-tight">CAMPUS OS</div>
        </div>
        <div className="text-[11px] text-mut leading-relaxed">
          <div>445 beds · 4 blocks · 2 wings</div>
          <div className="mt-1">outpass · complaints · mess · fees</div>
        </div>
        <div className="text-[11px] text-mut flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-phos" /> system online · v2.4
        </div>
      </aside>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8">
            <div className="text-[11px] uppercase tracking-[0.25em] text-mut">Hostel</div>
            <div className="text-lg font-medium tracking-tight">CAMPUS OS</div>
          </div>

          <div className="text-sm text-phos">// access console</div>
          <h1 className="text-2xl font-semibold tracking-tight mt-2">Sign in to your role</h1>
          <p className="text-sm text-mut mt-1">
            Select a clearance level to load the matching dashboard.
          </p>

          <div className="mt-6 flex gap-1 text-xs">
            {roles.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => pick(r.key)}
                className={`flex-1 px-2 py-2 rounded transition-colors ${
                  role === r.key ? "bg-phos/10 text-phos ring-1 ring-phos/20" : "text-mut hover:text-phos"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-5 space-y-3 text-sm">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-mut mb-1">
                {active.idLabel}
              </label>
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full bg-ink border border-line rounded-md px-3 py-2 text-phos outline-none focus:border-phos/50"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-mut mb-1">
                Passcode
              </label>
              <input
                type="password"
                defaultValue="hostel123"
                className="w-full bg-ink border border-line rounded-md px-3 py-2 text-phos outline-none focus:border-phos/50"
              />
            </div>
            <button
              type="submit"
              className="w-full h-9 rounded-md bg-phos text-ink font-medium tracking-wide hover:bg-phos/90 transition-colors"
            >
              Enter console
            </button>
            <div className="text-[11px] text-mut text-center">
              demo build · any passcode is accepted
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
