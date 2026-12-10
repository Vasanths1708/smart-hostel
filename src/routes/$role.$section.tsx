import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/Shell";
import { StudentSection } from "@/sections/student";
import { WardenSection } from "@/sections/warden";
import { AdminSection } from "@/sections/admin";
import type { Role } from "@/data/mock";

export const Route = createFileRoute("/$role/$section")({
  head: ({ params }) => {
    const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
    const title = `${cap(params.role)} · ${cap(params.section)} — Smart Hostel`;
    const description = `Smart Hostel Campus OS ${params.role} console: ${params.section} view for hostel operations.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: Dashboard,
});


function Dashboard() {
  const { role, section } = Route.useParams();
  const r = role as Role;
  return (
    <Shell role={r} section={section}>
      {r === "student" ? (
        <StudentSection section={section} />
      ) : r === "warden" ? (
        <WardenSection section={section} />
      ) : (
        <AdminSection section={section} />
      )}
    </Shell>
  );
}
