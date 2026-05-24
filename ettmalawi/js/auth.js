/* ================================================
   auth.js — Login, Registration & Session Logic
   ETT Malawi · Ujamaa Pamodzi Africa
   ================================================ */

"use strict";

const { useState } = React;

/* ── Helpers (also defined in app.js; safe to reuse locally) ── */
const _authBtn = (label, onClick, variant = "primary", extra = {}) =>
  React.createElement(Btn, { onClick, variant, full: true, style: { marginBottom: 12, ...extra } }, label);

/* ──────────────────────────────────────────────────────────────
   LoginPage
   Modes: "choice" | "login" | "register"
────────────────────────────────────────────────────────────── */
function LoginPage({ onLogin, onPublicView, onRegister }) {
  const [mode, setMode]       = useState("choice");
  const [email, setEmail]     = useState("");
  const [pass, setPass]       = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");

  const [reg, setReg] = useState({
    name: "", district: "", designation: "",
    email: "", school: "", cluster: "", password: ""
  });

  /* ── Login ─────────────────────────────────── */
  const doLogin = async () => {
    if (!email || !pass) { setErr("Please enter email and password"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));

    const stored  = JSON.parse(localStorage.getItem("ett_users") || "[]");
    const allUsers = [...USERS_INIT, ...stored];
    const u = allUsers.find(x => x.email === email && x.password === pass);

    setLoading(false);
    if (!u) { setErr("Invalid email or password"); return; }
    onLogin(u);
  };

  /* ── Register ──────────────────────────────── */
  const createAccount = () => {
    if (!reg.name || !reg.district || !reg.designation || !reg.email || !reg.password) {
      setErr("Please fill all mandatory fields"); return;
    }
    const users  = JSON.parse(localStorage.getItem("ett_users") || "[]");
    if (users.find(u => u.email === reg.email)) { setErr("Account already exists"); return; }

    const newUser = {
      id: Date.now().toString(),
      name: reg.name,
      district: reg.district,
      designation: reg.designation,
      email: reg.email,
      school: reg.school,
      cluster: reg.cluster,
      password: reg.password,
      role: "viewer",
      avatar: reg.name.split(" ").map(x => x[0]).join("").toUpperCase(),
      status: "active"
    };
    users.push(newUser);
    localStorage.setItem("ett_users", JSON.stringify(users));
    onRegister(newUser);
  };

  /* ── Render ────────────────────────────────── */
  return React.createElement("div", { className: "login-screen" },
    React.createElement("div", { className: "login-box" },

      /* Logo */
      React.createElement("div", { className: "login-logo" },
        React.createElement(AfricaLogo, { size: 60, variant: "black" }),
        React.createElement("h1", { style: { margin: "12px 0 5px" } }, "ETT Malawi"),
        React.createElement("p", { style: { color: "#6b7280" } }, "Ujamaa Pamodzi Africa")
      ),

      /* CHOICE */
      mode === "choice" && React.createElement("div", null,
        _authBtn("Login",              () => setMode("login")),
        _authBtn("Create Account",     () => setMode("register"), "secondary"),
        _authBtn("View Public Dashboard", onPublicView, "ghost", { marginBottom: 0 })
      ),

      /* LOGIN */
      mode === "login" && React.createElement("div", null,
        React.createElement("h2", { style: { marginBottom: 18 } }, "Sign In"),
        React.createElement(FInput, { label: "Email",    type: "email",    value: email, onChange: e => setEmail(e.target.value) }),
        React.createElement(FInput, { label: "Password", type: "password", value: pass,  onChange: e => setPass(e.target.value) }),
        err && React.createElement("div", { className: "login-error" }, err),
        React.createElement(Btn, { onClick: doLogin, disabled: loading, full: true },
          loading ? "Signing In…" : "Sign In"),
        React.createElement("div", { style: { marginTop: 12 } },
          React.createElement(Btn, { variant: "ghost", onClick: () => { setMode("choice"); setErr(""); } }, "← Back")
        )
      ),

      /* REGISTER */
      mode === "register" && React.createElement("div", null,
        React.createElement("h2", { style: { marginBottom: 18 } }, "Create Account"),
        React.createElement(FInput,   { label: "Full Name *",    value: reg.name,        onChange: e => setReg({...reg, name: e.target.value}) }),
        React.createElement(FSelect,  { label: "District *",     value: reg.district,    onChange: e => setReg({...reg, district: e.target.value}) },
          React.createElement("option", { value: "" }, "Select district"),
          ...DISTRICT_LIST.map(d => React.createElement("option", { key: d }, d))
        ),
        React.createElement(FInput,   { label: "Designation *",  value: reg.designation, onChange: e => setReg({...reg, designation: e.target.value}) }),
        React.createElement(FInput,   { label: "Email *",        type: "email", value: reg.email,    onChange: e => setReg({...reg, email: e.target.value}) }),
        React.createElement(FInput,   { label: "School Name",    value: reg.school,      onChange: e => setReg({...reg, school: e.target.value}) }),
        React.createElement(FInput,   { label: "Cluster Name",   value: reg.cluster,     onChange: e => setReg({...reg, cluster: e.target.value}) }),
        React.createElement(FInput,   { label: "Password *",     type: "password", value: reg.password, onChange: e => setReg({...reg, password: e.target.value}) }),
        err && React.createElement("div", { className: "login-error" }, err),
        React.createElement(Btn, { onClick: createAccount, full: true }, "Create Account"),
        React.createElement("div", { style: { marginTop: 12 } },
          React.createElement(Btn, { variant: "ghost", onClick: () => { setMode("choice"); setErr(""); } }, "← Back")
        )
      )
    )
  );
}
