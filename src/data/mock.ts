export type Role = "student" | "warden" | "admin";

export type Status = "PENDING" | "APPROVED" | "REJECTED";

export const outpasses: {
  id: string;
  name: string;
  roll: string;
  room: string;
  window: string;
  reason: string;
  status: Status;
}[] = [
  { id: "OP-1041", name: "A. Verma", roll: "CSE-2214", room: "B-204", window: "10:00–18:00", reason: "Personal errand", status: "PENDING" },
  { id: "OP-1042", name: "R. Menon", roll: "ELEC-2201", room: "C-118", window: "12:00–21:00", reason: "Family event", status: "PENDING" },
  { id: "OP-1043", name: "S. Iyer", roll: "MECH-2188", room: "A-302", window: "09:30–17:30", reason: "Hospital visit", status: "APPROVED" },
  { id: "OP-1044", name: "K. Das", roll: "CIVIL-2245", room: "D-077", window: "14:00–20:00", reason: "Late return history", status: "REJECTED" },
  { id: "OP-1045", name: "N. Rao", roll: "CSE-2302", room: "B-156", window: "11:00–19:00", reason: "Exam centre", status: "PENDING" },
];

export const students = [
  { name: "A. Verma", roll: "CSE-2214", room: "B-204", block: "B", year: "3rd", fee: "PAID", contact: "+91 98450 11224" },
  { name: "R. Menon", roll: "ELEC-2201", room: "C-118", block: "C", year: "2nd", fee: "DUE", contact: "+91 98450 33471" },
  { name: "S. Iyer", roll: "MECH-2188", room: "A-302", block: "A", year: "4th", fee: "PAID", contact: "+91 98450 90112" },
  { name: "K. Das", roll: "CIVIL-2245", room: "D-077", block: "D", year: "1st", fee: "DUE", contact: "+91 98450 66019" },
  { name: "N. Rao", roll: "CSE-2302", room: "B-156", block: "B", year: "2nd", fee: "PAID", contact: "+91 98450 77341" },
  { name: "P. Nair", roll: "IT-2260", room: "C-221", block: "C", year: "3rd", fee: "PAID", contact: "+91 98450 21990" },
];

export const rooms = [
  { room: "A-302", block: "A", type: "Triple", occupied: 3, capacity: 3, state: "FULL" },
  { room: "B-156", block: "B", type: "Double", occupied: 1, capacity: 2, state: "VACANT" },
  { room: "B-204", block: "B", type: "Double", occupied: 2, capacity: 2, state: "FULL" },
  { room: "C-118", block: "C", type: "Single", occupied: 1, capacity: 1, state: "FULL" },
  { room: "C-221", block: "C", type: "Triple", occupied: 2, capacity: 3, state: "VACANT" },
  { room: "D-077", block: "D", type: "Double", occupied: 0, capacity: 2, state: "MAINTENANCE" },
];

export const complaints = [
  { id: "CMP-311", student: "A. Verma", room: "B-204", category: "Electrical", detail: "Ceiling fan regulator dead", raised: "12 Apr", status: "OPEN" },
  { id: "CMP-312", student: "P. Nair", room: "C-221", category: "Plumbing", detail: "Bathroom tap leaking overnight", raised: "12 Apr", status: "IN PROGRESS" },
  { id: "CMP-313", student: "K. Das", room: "D-077", category: "Furniture", detail: "Study table drawer broken", raised: "13 Apr", status: "RESOLVED" },
  { id: "CMP-314", student: "N. Rao", room: "B-156", category: "Wi-Fi", detail: "No signal after 22:00", raised: "14 Apr", status: "OPEN" },
];

export const notices = [
  { id: "N-88", title: "Water supply interruption, Block C", by: "Facilities", date: "14 Apr", tag: "URGENT" },
  { id: "N-87", title: "Fee remittance deadline extended to 20 April", by: "Accounts", date: "13 Apr", tag: "FEES" },
  { id: "N-86", title: "Common room closure for repainting", by: "Maintenance", date: "12 Apr", tag: "GENERAL" },
  { id: "N-85", title: "Night curfew moved to 22:30 during exam week", by: "Warden Office", date: "10 Apr", tag: "RULES" },
];

export const mess = [
  { day: "Monday", breakfast: "Idli · Sambar", lunch: "Rice · Dal · Beans", dinner: "Chapati · Paneer" },
  { day: "Tuesday", breakfast: "Poha · Chai", lunch: "Rice · Rasam · Poriyal", dinner: "Fried rice · Manchurian" },
  { day: "Wednesday", breakfast: "Dosa · Chutney", lunch: "Curd rice · Pickle", dinner: "Chapati · Chicken curry" },
  { day: "Thursday", breakfast: "Upma · Banana", lunch: "Rice · Sambar · Fry", dinner: "Pulao · Raita" },
  { day: "Friday", breakfast: "Puri · Bhaji", lunch: "Biryani · Salan", dinner: "Chapati · Dal fry" },
];

export const rules = [
  "Entry to hostel premises closes at 22:00 on weekdays, 23:00 on weekends.",
  "Outpass must be approved by the block warden before leaving the campus gate.",
  "Room changes are processed only through the admin office, never informally.",
  "Electrical appliances above 1000W are not permitted inside rooms.",
  "Mess timings are fixed; no food is served outside the posted windows.",
  "Ragging in any form results in immediate disciplinary escalation.",
];

export const contacts = [
  { label: "Security desk", value: "011-4420 100", tone: "phos" as const },
  { label: "Infirmary", value: "011-4420 119", tone: "danger" as const },
  { label: "Warden — Block B", value: "+91 98860 40021", tone: "phos" as const },
  { label: "Admin office", value: "011-4420 000", tone: "phos" as const },
  { label: "Fire & rescue", value: "101", tone: "amber" as const },
];

export const wardens = [
  { name: "W. Sharma", block: "B", shift: "Day", students: 118, contact: "+91 98860 40021" },
  { name: "E. Marchetti", block: "C", shift: "Night", students: 104, contact: "+91 98860 40088" },
  { name: "H. Kulkarni", block: "A", shift: "Day", students: 121, contact: "+91 98860 40155" },
  { name: "T. Fernandes", block: "D", shift: "Night", students: 102, contact: "+91 98860 40190" },
];

export const hostels = [
  { name: "North Wing", blocks: "A, B", beds: 240, occupied: 231, warden: "H. Kulkarni" },
  { name: "South Wing", blocks: "C, D", beds: 205, occupied: 197, warden: "E. Marchetti" },
];

export const fees = [
  { roll: "CSE-2214", student: "A. Verma", term: "2024-II", amount: "₹ 42,000", paid: "₹ 42,000", status: "PAID" },
  { roll: "ELEC-2201", student: "R. Menon", term: "2024-II", amount: "₹ 42,000", paid: "₹ 20,000", status: "PARTIAL" },
  { roll: "CIVIL-2245", student: "K. Das", term: "2024-II", amount: "₹ 38,500", paid: "₹ 0", status: "DUE" },
  { roll: "IT-2260", student: "P. Nair", term: "2024-II", amount: "₹ 42,000", paid: "₹ 42,000", status: "PAID" },
];

export const feedback = [
  { day: "Mon", rating: 4.1, note: "Sambar under-salted" },
  { day: "Tue", rating: 4.6, note: "Manchurian well received" },
  { day: "Wed", rating: 3.8, note: "Curry too oily" },
  { day: "Thu", rating: 4.4, note: "Pulao good, raita cold" },
  { day: "Fri", rating: 4.7, note: "Biryani best of the week" },
];

export const currentStudent = {
  name: "A. Verma",
  roll: "CSE-2214",
  room: "B-204",
  block: "B",
  year: "3rd year · Computer Science",
  guardian: "S. Verma · +91 98450 11225",
  email: "a.verma@campus.edu",
  joined: "Aug 2022",
};
