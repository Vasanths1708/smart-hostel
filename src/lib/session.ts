import type { Role } from "@/data/mock";

const KEY = "smart-hostel-session";

export type Session = { role: Role; id: string; name: string };

export const roleProfile: Record<Role, { name: string; sub: string; initial: string }> = {
  student: { name: "A. Verma", sub: "student · B-204", initial: "S" },
  warden: { name: "W. Sharma", sub: "warden · block B", initial: "W" },
  admin: { name: "D. Kapoor", sub: "admin · campus", initial: "A" },
};

export function saveSession(s: Session) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(s));
}

export function readSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}
