import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { api } from "./api";
import Form from "./Form";
import Doctor from "./Doctor";
import Patient from "./Patient";
import "./style.css";

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <small>{now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "short", year: "numeric",
    hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true,
  })}</small>;
}

function App() {
  const [me, setMe] = useState(null);
  const loadMe = () => api("me/").then(setMe).catch(() => sessionStorage.clear());
  useEffect(() => { if (sessionStorage.getItem("token")) loadMe(); }, []);
  async function login(v) {
    sessionStorage.clear();
    const { token } = await api("login/", "POST", v);
    sessionStorage.setItem("token", token);
    await loadMe();
  }
  async function logout() {
    await api("logout/", "POST").catch(() => {});
    sessionStorage.clear();
    setMe(null);
  }
  return (
    <>
      <header><div><b>Ojas Clinic</b><br />Dr. Priyanka Ashish Patil<br /><Clock /></div>{me && <button onClick={logout}>Log out</button>}</header>
      <main>
        {!me ? <Form button="Log in" onSave={login} fields={[["username","Mobile number or doctor username"],["password","Password","password"]]} />
          : me.is_doctor ? <Doctor /> : <Patient id={me.patient_id} />}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);