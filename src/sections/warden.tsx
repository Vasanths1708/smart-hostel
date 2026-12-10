import { useState } from "react";
import {
  Field,
  Input,
  PageHead,
  Panel,
  Pill,
  Select,
  Stat,
  SubmitButton,
  Table,
  TextArea,
} from "@/components/kit";
import { complaints, feedback, mess, notices, outpasses, rooms, students } from "@/data/mock";

export function WardenSection({ section }: { section: string }) {
  switch (section) {
    case "students":
      return <Students />;
    case "rooms":
      return <Rooms />;
    case "outpass":
      return <OutpassControl />;
    case "complaints":
      return <Complaints />;
    case "notices":
      return <Notices />;
    case "mess":
      return <Mess />;
    case "reports":
      return <Reports />;
    default:
      return <Overview />;
  }
}

function Overview() {
  return (
    <>
      <PageHead
        title="Warden Overview"
        sub="Block B · 118 residents · shift 09:00–17:00"
        meta="updated 00:02:14"
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Pending" value="14" hint="+3 since 09:00" tone="amber" />
        <Stat label="Approved" value="82" hint="this week" />
        <Stat label="Rejected" value="7" hint="2 late returns" tone="danger" />
        <Stat label="Occupancy" value="96%" hint="428 / 445 beds" tone="cool" />
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <OutpassTable className="lg:col-span-2" />
        <Panel title="open complaints">
          <ul className="divide-y divide-line">
            {complaints
              .filter((c) => c.status !== "RESOLVED")
              .map((c) => (
                <li key={c.id} className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-phos flex-1">{c.category}</span>
                    <Pill value={c.status} />
                  </div>
                  <div className="text-xs text-mut mt-1">
                    {c.room} · {c.detail}
                  </div>
                </li>
              ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

function OutpassTable({ className = "" }: { className?: string }) {
  const [filter, setFilter] = useState<"All" | "Pending" | "Decided">("All");
  const rows = outpasses.filter((o) =>
    filter === "All" ? true : filter === "Pending" ? o.status === "PENDING" : o.status !== "PENDING",
  );
  return (
    <Panel
      title="outpass requests"
      className={className}
      right={
        <>
          {(["All", "Pending", "Decided"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2 py-1 rounded transition-colors ${
                filter === f ? "bg-phos/10 text-phos" : "text-mut hover:text-phos"
              }`}
            >
              {f}
            </button>
          ))}
        </>
      }
    >
      <Table head={["Student", "Room", "Window", "Status", "Action"]}>
        {rows.map((o) => (
          <tr key={o.id}>
            <td className="px-4 py-3">
              <div className="text-phos">{o.name}</div>
              <div className="text-xs text-mut">{o.roll}</div>
            </td>
            <td className="px-4 py-3 text-mut">{o.room}</td>
            <td className="px-4 py-3 text-mut">{o.window}</td>
            <td className="px-4 py-3">
              <Pill value={o.status} />
            </td>
            <td className="px-4 py-3 text-right whitespace-nowrap">
              {o.status === "PENDING" ? (
                <>
                  <button className="text-xs px-2 py-1 rounded bg-phos/10 text-phos ring-1 ring-phos/20 mr-1">
                    Approve
                  </button>
                  <button className="text-xs px-2 py-1 rounded text-mut hover:text-danger transition-colors">
                    Reject
                  </button>
                </>
              ) : (
                <span className="text-xs text-mut">—</span>
              )}
            </td>
          </tr>
        ))}
      </Table>
    </Panel>
  );
}

function OutpassControl() {
  return (
    <>
      <PageHead title="Outpass Control" sub="Approve leave requests · 14 pending across 4 blocks" />
      <div className="grid lg:grid-cols-3 gap-4">
        <OutpassTable className="lg:col-span-2" />
        <Panel title="decision note">
          <form className="p-4 space-y-3 text-sm" onSubmit={(e) => e.preventDefault()}>
            <Field label="Request">
              <Select defaultValue="OP-1041">
                {outpasses.map((o) => (
                  <option key={o.id}>{o.id}</option>
                ))}
              </Select>
            </Field>
            <Field label="Decision">
              <Select defaultValue="Approve">
                <option>Approve</option>
                <option>Reject</option>
                <option>Ask for details</option>
              </Select>
            </Field>
            <Field label="Remark">
              <TextArea placeholder="Visible to the student" />
            </Field>
            <SubmitButton>Record decision</SubmitButton>
          </form>
        </Panel>
      </div>
    </>
  );
}

function Students() {
  return (
    <>
      <PageHead title="Students" sub="Residents under your blocks" />
      <Panel title="resident register">
        <Table head={["Student", "Room", "Block", "Year", "Fee"]}>
          {students.map((s) => (
            <tr key={s.roll}>
              <td className="px-4 py-3">
                <div className="text-phos">{s.name}</div>
                <div className="text-xs text-mut">{s.roll}</div>
              </td>
              <td className="px-4 py-3 text-mut">{s.room}</td>
              <td className="px-4 py-3 text-mut">{s.block}</td>
              <td className="px-4 py-3 text-mut">{s.year}</td>
              <td className="px-4 py-3 text-right">
                <Pill value={s.fee} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function Rooms() {
  return (
    <>
      <PageHead title="Rooms" sub="Allocation and maintenance state" />
      <Panel title="room register">
        <Table head={["Room", "Block", "Type", "Occupancy", "State"]}>
          {rooms.map((r) => (
            <tr key={r.room}>
              <td className="px-4 py-3 text-phos">{r.room}</td>
              <td className="px-4 py-3 text-mut">{r.block}</td>
              <td className="px-4 py-3 text-mut">{r.type}</td>
              <td className="px-4 py-3 text-mut">
                {r.occupied}/{r.capacity}
              </td>
              <td className="px-4 py-3 text-right">
                <Pill value={r.state} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function Complaints() {
  return (
    <>
      <PageHead title="Complaints" sub="Triage and resolve resident tickets" />
      <Panel title="complaint queue">
        <Table head={["Ref", "Student", "Category", "Detail", "Status"]}>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td className="px-4 py-3 text-phos">{c.id}</td>
              <td className="px-4 py-3 text-mut">{c.student}</td>
              <td className="px-4 py-3 text-mut">{c.category}</td>
              <td className="px-4 py-3 text-mut">{c.detail}</td>
              <td className="px-4 py-3 text-right">
                <Pill value={c.status} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function Notices() {
  return (
    <>
      <PageHead title="Notices" sub="Publish to the block notice board" />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="post notice">
          <form className="p-4 space-y-3 text-sm" onSubmit={(e) => e.preventDefault()}>
            <Field label="Title">
              <Input placeholder="Water supply interruption" />
            </Field>
            <Field label="Tag">
              <Select defaultValue="GENERAL">
                <option>GENERAL</option>
                <option>URGENT</option>
                <option>RULES</option>
                <option>FEES</option>
              </Select>
            </Field>
            <Field label="Body">
              <TextArea placeholder="Details for residents" />
            </Field>
            <SubmitButton>Publish notice</SubmitButton>
          </form>
        </Panel>
        <Panel title="published" className="lg:col-span-2">
          <Table head={["Ref", "Title", "By", "Tag"]}>
            {notices.map((n) => (
              <tr key={n.id}>
                <td className="px-4 py-3 text-phos">{n.id}</td>
                <td className="px-4 py-3 text-mut">{n.title}</td>
                <td className="px-4 py-3 text-mut">{n.by}</td>
                <td className="px-4 py-3 text-right">
                  <Pill value={n.tag} />
                </td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}

function Mess() {
  return (
    <>
      <PageHead title="Mess" sub="Menu rotation and resident feedback" />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="weekly menu" className="lg:col-span-2">
          <Table head={["Day", "Breakfast", "Lunch", "Dinner"]} alignLast={false}>
            {mess.map((m) => (
              <tr key={m.day}>
                <td className="px-4 py-3 text-phos">{m.day}</td>
                <td className="px-4 py-3 text-mut">{m.breakfast}</td>
                <td className="px-4 py-3 text-mut">{m.lunch}</td>
                <td className="px-4 py-3 text-mut">{m.dinner}</td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="feedback digest">
          <ul className="divide-y divide-line">
            {feedback.map((f) => (
              <li key={f.day} className="px-4 py-3 flex items-center gap-3 text-sm">
                <span className="text-mut w-10">{f.day}</span>
                <span className="text-amber">{f.rating}</span>
                <span className="text-mut text-xs flex-1 text-right">{f.note}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

function Reports() {
  return (
    <>
      <PageHead title="Reports" sub="Weekly operational summary for the admin office" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Outpass total" value="103" hint="last 7 days" />
        <Stat label="Avg approval" value="6m" hint="decision latency" tone="cool" />
        <Stat label="Complaints" value="4" hint="1 escalated" tone="amber" />
        <Stat label="Mess score" value="4.3" hint="126 responses" />
      </div>
      <Panel title="export">
        <div className="p-4 space-y-2 text-sm text-mut">
          <div className="flex justify-between">
            <span>Outpass ledger · 2024-II</span>
            <button className="text-phos hover:underline">download csv</button>
          </div>
          <div className="flex justify-between">
            <span>Complaint resolution log</span>
            <button className="text-phos hover:underline">download csv</button>
          </div>
          <div className="flex justify-between">
            <span>Occupancy snapshot</span>
            <button className="text-phos hover:underline">download csv</button>
          </div>
        </div>
      </Panel>
    </>
  );
}
