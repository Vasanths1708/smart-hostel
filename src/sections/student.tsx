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
import {
  complaints,
  contacts,
  currentStudent,
  feedback,
  mess,
  notices,
  outpasses,
  rooms,
  rules,
} from "@/data/mock";

export function StudentSection({ section }: { section: string }) {
  switch (section) {
    case "profile":
      return <Profile />;
    case "room":
      return <RoomDetails />;
    case "outpass":
      return <ApplyOutpass />;
    case "status":
      return <OutpassStatus />;
    case "complaints":
      return <Complaints />;
    case "mess":
      return <MessMenu />;
    case "feedback":
      return <MessFeedback />;
    case "notices":
      return <Notices />;
    case "rules":
      return <Rules />;
    case "contacts":
      return <Contacts />;
    default:
      return <Overview />;
  }
}

function Overview() {
  const mine = outpasses.filter((o) => o.roll === currentStudent.roll);
  return (
    <>
      <PageHead
        title="Student Console"
        sub={`${currentStudent.name} · ${currentStudent.roll} · room ${currentStudent.room}`}
        meta="updated 00:02:14"
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Outpass" value={String(mine.length)} hint="active this month" tone="amber" />
        <Stat label="Complaints" value="1" hint="open ticket" tone="danger" />
        <Stat label="Mess rating" value="4.3" hint="your average score" />
        <Stat label="Fee status" value="PAID" hint="term 2024-II" tone="cool" />
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="latest notices" className="lg:col-span-2">
          <ul className="divide-y divide-line">
            {notices.map((n) => (
              <li key={n.id} className="px-4 py-3 flex items-center gap-3">
                <span className="text-sm text-phos flex-1">{n.title}</span>
                <span className="text-xs text-mut">{n.date}</span>
                <Pill value={n.tag} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="today's mess">
          <div className="p-4 space-y-2 text-sm">
            <Row k="Breakfast" v={mess[0]?.breakfast ?? "—"} />
            <Row k="Lunch" v={mess[0]?.lunch ?? "—"} />
            <Row k="Dinner" v={mess[0]?.dinner ?? "—"} />
          </div>
        </Panel>
      </div>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-mut">{k}</span>
      <span className="text-phos text-right">{v}</span>
    </div>
  );
}

function Profile() {
  return (
    <>
      <PageHead title="Profile" sub="Resident record as held by the hostel office" />
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="identity">
          <div className="p-4 space-y-2 text-sm">
            <Row k="Name" v={currentStudent.name} />
            <Row k="Roll number" v={currentStudent.roll} />
            <Row k="Programme" v={currentStudent.year} />
            <Row k="Email" v={currentStudent.email} />
            <Row k="Joined" v={currentStudent.joined} />
          </div>
        </Panel>
        <Panel title="hostel & guardian">
          <div className="p-4 space-y-2 text-sm">
            <Row k="Block" v={currentStudent.block} />
            <Row k="Room" v={currentStudent.room} />
            <Row k="Guardian" v={currentStudent.guardian} />
            <Row k="Fee term" v="2024-II · PAID" />
            <Row k="Curfew" v="22:00 weekdays" />
          </div>
        </Panel>
      </div>
    </>
  );
}

function RoomDetails() {
  const room = rooms.find((r) => r.room === currentStudent.room)!;
  return (
    <>
      <PageHead title="Room Details" sub={`Allocation for ${currentStudent.roll}`} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Room" value={room.room} hint={`block ${room.block}`} />
        <Stat label="Type" value={room.type} hint={`${room.capacity} beds`} tone="cool" />
        <Stat label="Occupied" value={`${room.occupied}/${room.capacity}`} hint="current" tone="amber" />
        <Stat label="State" value={room.state} hint="allocation status" />
      </div>
      <Panel title="roommates">
        <Table head={["Student", "Roll", "Year", "Contact"]} alignLast={false}>
          <tr>
            <td className="px-4 py-3 text-phos">A. Verma</td>
            <td className="px-4 py-3 text-mut">CSE-2214</td>
            <td className="px-4 py-3 text-mut">3rd</td>
            <td className="px-4 py-3 text-mut">+91 98450 11224</td>
          </tr>
          <tr>
            <td className="px-4 py-3 text-phos">M. Bansal</td>
            <td className="px-4 py-3 text-mut">CSE-2219</td>
            <td className="px-4 py-3 text-mut">3rd</td>
            <td className="px-4 py-3 text-mut">+91 98450 11288</td>
          </tr>
        </Table>
      </Panel>
    </>
  );
}

function ApplyOutpass() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead title="Apply Outpass" sub="Requires warden approval before exit" />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="apply outpass">
          <form
            className="p-4 space-y-3 text-sm"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <Field label="Student">
              <div className="border border-line rounded-md px-3 py-2 text-phos">
                {currentStudent.name} · {currentStudent.room}
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Out">
                <Input type="time" defaultValue="10:00" />
              </Field>
              <Field label="Return">
                <Input type="time" defaultValue="18:00" />
              </Field>
            </div>
            <Field label="Type">
              <Select defaultValue="Day outpass">
                <option>Day outpass</option>
                <option>Night outpass</option>
                <option>Home leave</option>
              </Select>
            </Field>
            <Field label="Destination">
              <Input defaultValue="City center" />
            </Field>
            <Field label="Reason">
              <TextArea defaultValue="Personal errand, returning before curfew" />
            </Field>
            <SubmitButton>Submit request</SubmitButton>
            <div className="text-[11px] text-mut text-center">
              {sent ? "request queued for warden review" : "requires warden approval before exit"}
            </div>
          </form>
        </Panel>
        <Panel title="rules for outpass" className="lg:col-span-2">
          <ul className="p-4 space-y-2 text-sm text-mut">
            {rules.slice(0, 4).map((r) => (
              <li key={r} className="flex gap-2">
                <span className="text-phos">›</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

function OutpassStatus() {
  return (
    <>
      <PageHead title="Outpass Status" sub="Your submitted requests and their decisions" />
      <Panel title="my requests">
        <Table head={["Ref", "Window", "Reason", "Status"]}>
          {outpasses.map((o) => (
            <tr key={o.id}>
              <td className="px-4 py-3 text-phos">{o.id}</td>
              <td className="px-4 py-3 text-mut">{o.window}</td>
              <td className="px-4 py-3 text-mut">{o.reason}</td>
              <td className="px-4 py-3 text-right">
                <Pill value={o.status} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function Complaints() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead title="Complaints" sub="Raise and track maintenance issues" />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="raise complaint">
          <form
            className="p-4 space-y-3 text-sm"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <Field label="Category">
              <Select defaultValue="Electrical">
                <option>Electrical</option>
                <option>Plumbing</option>
                <option>Furniture</option>
                <option>Wi-Fi</option>
                <option>Cleanliness</option>
              </Select>
            </Field>
            <Field label="Room">
              <Input defaultValue={currentStudent.room} />
            </Field>
            <Field label="Detail">
              <TextArea placeholder="Describe the issue" />
            </Field>
            <SubmitButton>File complaint</SubmitButton>
            {sent ? <div className="text-[11px] text-phos text-center">complaint logged</div> : null}
          </form>
        </Panel>
        <Panel title="my tickets" className="lg:col-span-2">
          <Table head={["Ref", "Category", "Detail", "Status"]}>
            {complaints.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 text-phos">{c.id}</td>
                <td className="px-4 py-3 text-mut">{c.category}</td>
                <td className="px-4 py-3 text-mut">{c.detail}</td>
                <td className="px-4 py-3 text-right">
                  <Pill value={c.status} />
                </td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}

function MessMenu() {
  return (
    <>
      <PageHead title="Mess Menu" sub="Weekly rotation · served in the central hall" />
      <Panel title="weekly menu">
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
    </>
  );
}

function MessFeedback() {
  const [rating, setRating] = useState(4);
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead title="Mess Feedback" sub="Rate today's meals · feeds the warden report" />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="submit feedback">
          <form
            className="p-4 space-y-3 text-sm"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <Field label="Meal">
              <Select defaultValue="Lunch">
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
              </Select>
            </Field>
            <Field label={`Rating · ${rating}/5`}>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    type="button"
                    key={n}
                    onClick={() => setRating(n)}
                    className={`flex-1 py-1.5 rounded text-xs transition-colors ${
                      n <= rating ? "bg-phos/10 text-phos ring-1 ring-phos/20" : "text-mut ring-1 ring-line"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Notes">
              <TextArea placeholder="What could be better?" />
            </Field>
            <SubmitButton>Send feedback</SubmitButton>
            {sent ? <div className="text-[11px] text-phos text-center">feedback recorded</div> : null}
          </form>
        </Panel>
        <Panel title="this week" className="lg:col-span-2">
          <Table head={["Day", "Rating", "Note"]} alignLast={false}>
            {feedback.map((f) => (
              <tr key={f.day}>
                <td className="px-4 py-3 text-phos">{f.day}</td>
                <td className="px-4 py-3 text-amber">{f.rating}</td>
                <td className="px-4 py-3 text-mut">{f.note}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}

function Notices() {
  return (
    <>
      <PageHead title="Notices" sub="Posted by warden office, accounts and facilities" />
      <Panel title="notice board">
        <ul className="divide-y divide-line">
          {notices.map((n) => (
            <li key={n.id} className="px-4 py-4">
              <div className="flex items-center gap-3">
                <span className="text-sm text-phos flex-1">{n.title}</span>
                <Pill value={n.tag} />
              </div>
              <div className="text-[11px] text-mut mt-1">
                {n.id} · {n.by} · {n.date}
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

function Rules() {
  return (
    <>
      <PageHead title="Hostel Rules" sub="Binding on all residents of the hostel" />
      <Panel title="code of residence">
        <ol className="p-4 space-y-3 text-sm">
          {rules.map((r, i) => (
            <li key={r} className="flex gap-3">
              <span className="text-mut">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-phos">{r}</span>
            </li>
          ))}
        </ol>
      </Panel>
    </>
  );
}

function Contacts() {
  return (
    <>
      <PageHead title="Emergency Contacts" sub="Available 24/7 from any block phone" />
      <Panel title="contacts">
        <ul className="divide-y divide-line">
          {contacts.map((c) => (
            <li key={c.label} className="px-4 py-3 flex items-center justify-between text-sm">
              <span className="text-mut">{c.label}</span>
              <span
                className={
                  c.tone === "danger" ? "text-danger" : c.tone === "amber" ? "text-amber" : "text-phos"
                }
              >
                {c.value}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
