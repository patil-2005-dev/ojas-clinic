import { useState } from "react";
import { api } from "./api";
import Form from "./Form";

const blank = { name: "", dosage: "", timing: "", days: "" };

export default function VisitForm({ patientId, visit, onDone }) {
  const [medicines, setMedicines] = useState(visit?.medicines ?? [blank]);
  const change = (i, key, value) => setMedicines(medicines.map((m, n) => (n === i ? { ...m, [key]: value } : m)));
  async function save(v) {
    const url = `patients/${patientId}/visits/` + (visit ? `${visit.id}/` : "");
    await api(url, visit ? "PUT" : "POST", { ...v, follow_up_date: v.follow_up_date || null, medicines });
    await onDone();
  }
  return (
    <Form button="Save visit" onSave={save}
      initial={visit ?? {}}
      fields={[["symptoms","Symptoms"],["disease","Disease"],["follow_up_date","Follow-up date","date"]]}>
      <h3>Medicines</h3>
      {medicines.map((m, i) => (
        <fieldset key={i}>
          {Object.keys(blank).map((k) => <input key={k} placeholder={k} aria-label={k} required type={k === "days" ? "number" : "text"} value={m[k]} onChange={(e) => change(i, k, e.target.value)} />)}
          <button type="button" onClick={() => setMedicines(medicines.filter((_, n) => n !== i))}>Remove</button>
        </fieldset>
      ))}
      <button type="button" onClick={() => setMedicines([...medicines, blank])}>Add medicine</button>
      <button type="button" onClick={onDone}>Cancel</button>
    </Form>
  );
}