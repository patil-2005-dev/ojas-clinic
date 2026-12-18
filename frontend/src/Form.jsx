import { useState } from "react";

// fields: [name, label, type]
export default function Form({ fields, initial = {}, button, onSave, children }) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState("");
  const isLogin = button === "Log in";
  async function submit(e) {
    e.preventDefault();
    try { setError(""); await onSave(values); } catch (err) { setError(err.message); }
  }
  const set = (name) => (e) => setValues({ ...values, [name]: e.target.value });
  // On the login page the browser may fill in saved logins; on other forms it must not
  const autoComplete = (name) =>
    isLogin ? (name === "password" ? "current-password" : "username")
            : (name === "password" ? "new-password" : "off");
  return (
    <form onSubmit={submit}>
      {fields.map(([name, label, type = "text"]) => (
        <label key={name}>{label}
          {name === "gender" ? (
            <select required value={values.gender ?? ""} onChange={set("gender")}>
              <option value="">Choose</option>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select>
          ) : (
            <input type={type} value={values[name] ?? ""} autoComplete={autoComplete(name)}
              required={name !== "address" && name !== "follow_up_date"} onChange={set(name)} />
          )}
        </label>
      ))}
      {children}
      {error && <p role="alert">{error}</p>}
      <button>{button}</button>
    </form>
  );
}