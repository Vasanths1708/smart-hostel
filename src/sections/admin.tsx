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
} from "@/components/kit";
import { fees, hostels, rooms, students, wardens } from "@/data/mock";

export function AdminSection({ section }: { section: string }) {
  switch (section) {
    case "students":
      return <ManageStudents />;
    case "wardens":
      return <ManageWardens />;
    case "rooms":
      return <ManageRooms />;
    case "hostels":
      return <ManageHostels />;
    case "fees":
      return <Fees />;
    case "reports":
      return <Reports />;
    case "settings":
      return <Settings />;
    default:
      return <Overview />;
  }
}

function Overview() {
  return (
    <>
      <PageHead title="Admin Overview" sub="2 wings · 4 blocks · 445 beds" meta="updated 00:02:14" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Students" value="428" hint="active residents" />
        <Stat label="Wardens" value="4" hint="2 day · 2 night" tone="cool" />
        <Stat label="Fees due" value="₹ 3.4L" hint="31 accounts" tone="danger" />
        <Stat label="Occupancy" value="96%" hint="428 / 445 beds" tone="amber" />
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="hostels">
          <Table head={["Wing", "Blocks", "Beds", "Occupied"]}>
            {hostels.map((h) => (
              <tr key={h.name}>
                <td className="px-4 py-3 text-phos">{h.name}</td>
                <td className="px-4 py-3 text-mut">{h.blocks}</td>
                <td className="px-4 py-3 text-mut">{h.beds}</td>
                <td className="px-4 py-3 text-right text-mut">{h.occupied}</td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="fee exceptions">
          <Table head={["Student", "Term", "Balance", "Status"]}>
            {fees
              .filter((f) => f.status !== "PAID")
              .map((f) => (
                <tr key={f.roll}>
                  <td className="px-4 py-3 text-phos">{f.student}</td>
                  <td className="px-4 py-3 text-mut">{f.term}</td>
                  <td className="px-4 py-3 text-mut">{f.amount}</td>
                  <td className="px-4 py-3 text-right">
                    <Pill value={f.status} />
                  </td>
                </tr>
              ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}

function ManageStudents() {
  return (
    <>
      <PageHead title="Manage Students" sub="Enrol, allocate and update resident records" />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="add student">
          <form className="p-4 space-y-3 text-sm" onSubmit={(e) => e.preventDefault()}>
            <Field label="Name">
              <Input placeholder="Full name" />
            </Field>
            <Field label="Roll number">
              <Input placeholder="CSE-2311" />
            </Field>
            <Field label="Room">
              <Select defaultValue="B-156">
                {rooms.map((r) => (
                  <option key={r.room}>{r.room}</option>
                ))}
              </Select>
            </Field>
            <SubmitButton>Create record</SubmitButton>
          </form>
        </Panel>
        <Panel title="student directory" className="lg:col-span-2">
          <Table head={["Student", "Room", "Year", "Contact", "Fee"]}>
            {students.map((s) => (
              <tr key={s.roll}>
                <td className="px-4 py-3">
                  <div className="text-phos">{s.name}</div>
                  <div className="text-xs text-mut">{s.roll}</div>
                </td>
                <td className="px-4 py-3 text-mut">{s.room}</td>
                <td className="px-4 py-3 text-mut">{s.year}</td>
                <td className="px-4 py-3 text-mut">{s.contact}</td>
                <td className="px-4 py-3 text-right">
                  <Pill value={s.fee} />
                </td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}

function ManageWardens() {
  return (
    <>
      <PageHead title="Manage Wardens" sub="Block assignments and shift coverage" />
      <Panel title="warden roster">
        <Table head={["Warden", "Block", "Shift", "Students", "Contact"]}>
          {wardens.map((w) => (
            <tr key={w.name}>
              <td className="px-4 py-3 text-phos">{w.name}</td>
              <td className="px-4 py-3 text-mut">{w.block}</td>
              <td className="px-4 py-3 text-mut">{w.shift}</td>
              <td className="px-4 py-3 text-mut">{w.students}</td>
              <td className="px-4 py-3 text-right text-mut">{w.contact}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function ManageRooms() {
  return (
    <>
      <PageHead title="Manage Rooms" sub="Capacity, allocation and maintenance flags" />
      <Panel title="room inventory">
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

function ManageHostels() {
  return (
    <>
      <PageHead title="Manage Hostels" sub="Wings, blocks and assigned wardens" />
      <Panel title="hostel structure">
        <Table head={["Wing", "Blocks", "Beds", "Occupied", "Warden"]}>
          {hostels.map((h) => (
            <tr key={h.name}>
              <td className="px-4 py-3 text-phos">{h.name}</td>
              <td className="px-4 py-3 text-mut">{h.blocks}</td>
              <td className="px-4 py-3 text-mut">{h.beds}</td>
              <td className="px-4 py-3 text-mut">{h.occupied}</td>
              <td className="px-4 py-3 text-right text-mut">{h.warden}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function Fees() {
  return (
    <>
      <PageHead title="Fee Management" sub="Term 2024-II · collections and balances" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Billed" value="₹ 1.79Cr" hint="term total" />
        <Stat label="Collected" value="₹ 1.45Cr" hint="81% of billed" tone="cool" />
        <Stat label="Outstanding" value="₹ 3.4L" hint="31 accounts" tone="danger" />
        <Stat label="Partial" value="12" hint="instalment plans" tone="amber" />
      </div>
      <Panel title="fee ledger">
        <Table head={["Student", "Roll", "Term", "Billed", "Paid", "Status"]}>
          {fees.map((f) => (
            <tr key={f.roll}>
              <td className="px-4 py-3 text-phos">{f.student}</td>
              <td className="px-4 py-3 text-mut">{f.roll}</td>
              <td className="px-4 py-3 text-mut">{f.term}</td>
              <td className="px-4 py-3 text-mut">{f.amount}</td>
              <td className="px-4 py-3 text-mut">{f.paid}</td>
              <td className="px-4 py-3 text-right">
                <Pill value={f.status} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}

function Reports() {
  return (
    <>
      <PageHead title="Reports" sub="Campus-wide operational and financial exports" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Outpass" value="412" hint="campus, 7 days" />
        <Stat label="Complaints" value="27" hint="4 escalated" tone="amber" />
        <Stat label="Turnover" value="3.1%" hint="room changes" tone="cool" />
        <Stat label="Defaulters" value="31" hint="fee overdue" tone="danger" />
      </div>
      <Panel title="export">
        <div className="p-4 space-y-2 text-sm text-mut">
          {["Fee collection statement", "Occupancy by block", "Complaint SLA report", "Mess spend vs rating"].map(
            (r) => (
              <div key={r} className="flex justify-between">
                <span>{r}</span>
                <button className="text-phos hover:underline">download csv</button>
              </div>
            ),
          )}
        </div>
      </Panel>
    </>
  );
}

function Settings() {
  return (
    <>
      <PageHead title="System Settings" sub="Policies applied across all hostels" />
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="policy">
          <form className="p-4 space-y-3 text-sm" onSubmit={(e) => e.preventDefault()}>
            <Field label="Weekday curfew">
              <Input type="time" defaultValue="22:00" />
            </Field>
            <Field label="Weekend curfew">
              <Input type="time" defaultValue="23:00" />
            </Field>
            <Field label="Outpass auto-expiry">
              <Select defaultValue="24 hours">
                <option>12 hours</option>
                <option>24 hours</option>
                <option>48 hours</option>
              </Select>
            </Field>
            <SubmitButton>Save policy</SubmitButton>
          </form>
        </Panel>
        <Panel title="access control">
          <ul className="divide-y divide-line text-sm">
            {[
              ["Student self-registration", "DISABLED"],
              ["Warden can edit rooms", "ENABLED"],
              ["Fee reminders (email)", "ENABLED"],
              ["Audit log retention", "365 days"],
            ].map(([k, v]) => (
              <li key={k} className="px-4 py-3 flex justify-between">
                <span className="text-mut">{k}</span>
                <span className="text-phos">{v}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
