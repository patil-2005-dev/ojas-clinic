import { useEffect, useState } from "react";
import { api } from "./api";
import Form from "./Form";
import VisitForm from "./VisitForm";
import { when, dayOf } from "./time";

export const patientFields = [["name","Name"],["age","Age","number"],["gender","Gender (Female, Male or Other)"],["address","Address"]];

export default function Patient({ id, isDoctor, onBack }) {
  const [p, setP] = useState(null);
  const [editing, setEditing] = useState(null); // "details", "new" or a visit
  const load = () => api(`patients/${id}/`).then(setP);
  useEffect(() => { load(); }, [id]);
  if (!p) return <p>Loading…</p>;
  const done = async () => { setEditing(null); await load(); };

  if (editing === "details")
    return <Form fields={patientFields} initial={p} button="Save details" onSave={async (v) => { await api(`patients/${id}/`, "PUT", { name: v.name, age: v.age, gender: v.gender, address: v.address }); await done(); }} />;
  if (editing) return <VisitForm patientId={id} visit={editing === "new" ? null : editing} onDone={done} />;

  return (
    <>
      {isDoctor && <button onClick={onBack}>Back to patients</button>}
      <h2>{p.name}</h2>
      <p>{p.age} years, {p.gender}. {p.address}</p>
      {isDoctor && <p><button onClick={() => setEditing("new")}>Add visit</button> <button onClick={() => setEditing("details")}>Edit details</button></p>}
      {p.visits.length === 0 && <p>No visits yet.</p>}
      {p.visits.map((v) => (
        <section key={v.id}>
          <h3>{when(v.visited_at)}: {v.disease}</h3>
          <p>Symptoms: {v.symptoms}</p>
          {v.follow_up_date && <p>Follow-up: {dayOf(v.follow_up_date)}</p>}
          <ul>{v.medicines.map((m, i) => <li key={i}>{m.name}, {m.dosage}, {m.timing}, {m.days} days</li>)}</ul>
          {isDoctor && <button onClick={() => setEditing(v)}>Edit visit</button>}
        </section>
      ))}
    </>
  );
}