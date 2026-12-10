import type { ReactNode } from "react";

export function Panel({
  title,
  right,
  children,
  className = "",
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-lg bg-panel ring-1 ring-line overflow-hidden ${className}`}>
      <div className="px-4 py-3 border-b border-line flex items-center gap-2">
        <div className="text-sm text-phos">// {title}</div>
        {right ? <div className="ml-auto flex gap-1 text-xs">{right}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function Stat({
  label,
  value,
  hint,
  tone = "phos",
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "phos" | "amber" | "cool" | "danger";
}) {
  const toneClass =
    tone === "amber"
      ? "text-amber"
      : tone === "cool"
        ? "text-cool"
        : tone === "danger"
          ? "text-danger"
          : "text-phos";
  return (
    <div className="rounded-lg bg-panel ring-1 ring-line p-4">
      <div className="text-[11px] uppercase tracking-[0.2em] text-mut">{label}</div>
      <div className={`text-3xl font-semibold mt-2 ${toneClass}`}>{value}</div>
      <div className="text-xs text-mut mt-1">{hint}</div>
    </div>
  );
}

const pillTone: Record<string, string> = {
  PENDING: "bg-amber/10 text-amber ring-amber/20",
  "IN PROGRESS": "bg-amber/10 text-amber ring-amber/20",
  PARTIAL: "bg-amber/10 text-amber ring-amber/20",
  VACANT: "bg-cool/10 text-cool ring-cool/20",
  MAINTENANCE: "bg-danger/10 text-danger ring-danger/20",
  APPROVED: "bg-phos/10 text-phos ring-phos/20",
  RESOLVED: "bg-phos/10 text-phos ring-phos/20",
  PAID: "bg-phos/10 text-phos ring-phos/20",
  FULL: "bg-phos/10 text-phos ring-phos/20",
  REJECTED: "bg-danger/10 text-danger ring-danger/20",
  OPEN: "bg-danger/10 text-danger ring-danger/20",
  DUE: "bg-danger/10 text-danger ring-danger/20",
};

export function Pill({ value }: { value: string }) {
  const tone = pillTone[value] ?? "bg-mut/10 text-mut ring-mut/20";
  return (
    <span className={`text-xs px-2 py-0.5 rounded ring-1 whitespace-nowrap ${tone}`}>{value}</span>
  );
}

export function Table({
  head,
  children,
  alignLast = true,
}: {
  head: string[];
  children: ReactNode;
  alignLast?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-[11px] uppercase tracking-[0.15em] text-mut border-b border-line">
            {head.map((h, i) => (
              <th
                key={h}
                className={`font-medium px-4 py-2 ${
                  alignLast && i === head.length - 1 ? "text-right" : "text-left"
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.15em] text-mut mb-1">{label}</label>
      {children}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full bg-ink border border-line rounded-md px-3 py-2 text-sm text-phos placeholder-mut outline-none focus:border-phos/50"
    />
  );
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className="w-full bg-ink border border-line rounded-md px-3 py-2 text-sm text-phos placeholder-mut outline-none focus:border-phos/50 min-h-[80px]"
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="w-full bg-ink border border-line rounded-md px-3 py-2 text-sm text-phos outline-none focus:border-phos/50"
    />
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="submit"
      className="w-full h-9 rounded-md bg-phos text-ink font-medium tracking-wide hover:bg-phos/90 transition-colors"
    >
      {children}
    </button>
  );
}

export function PageHead({ title, sub, meta }: { title: string; sub: string; meta?: string }) {
  return (
    <div className="flex items-end justify-between mb-5 gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-phos">{title}</h1>
        <p className="text-sm text-mut mt-1">{sub}</p>
      </div>
      {meta ? <div className="text-xs text-mut whitespace-nowrap">{meta}</div> : null}
    </div>
  );
}
