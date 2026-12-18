import { useEffect, useState } from "react";
import { api } from "./api";
import Form from "./Form";
import Patient, { patientFields } from "./Patient";

export default function Doctor() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null); // patient id or "add"
  useEffect(() => { if (!open) api("patients/?q=" + encodeURIComponent(q)).then(setList); }, [q, open]);

  if (open === "add")
    return (
      <>
        <button onClick={() => setOpen(null)}>Back to patients</button>
        <Form button="Add patient" fields={[...patientFields, ["mobile","Mobile (10 digits)"], ["password","Password","password"]]}
          onSave={async (v) => setOpen((await api("patients/", "POST", v)).id)} />
      </>
    );
  if (open) return <Patient id={open} isDoctor onBack={() => setOpen(null)} />;
  return (
    <>
      <h2>Patients</h2>
      <button onClick={() => setOpen("add")}>Add patient</button>
      <input placeholder="Search name or mobile" value={q} onChange={(e) => setQ(e.target.value)} />
      <ul>{list.map((p) => <li key={p.id}><button onClick={() => setOpen(p.id)}>{p.name} ({p.mobile})</button></li>)}</ul>
      {list.length === 0 && <p>No patients found.</p>}
    </>
  );
}
