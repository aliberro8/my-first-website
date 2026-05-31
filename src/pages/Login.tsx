import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const { push } = useToast();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [err, setErr] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (form.username.trim().length < 3) errors.username = "At least 3 characters";
    if (mode === "register" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errors.email = "Valid email required";
    if (form.password.length < 6) errors.password = "Min 6 characters";
    if (mode === "register" && form.password !== form.confirm)
      errors.confirm = "Passwords don't match";
    setErr(errors);
    if (Object.keys(errors).length) return;

    login(form.username, form.email || `${form.username}@demo.com`);
    push(mode === "login" ? `Welcome back, ${form.username}!` : `Account created — welcome ${form.username}!`);
    nav("/");
  };

  const field =
    "w-full rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs placeholder-white/40 focus:border-yellow-400 focus:outline-none xs:px-3 xs:py-2 sm:py-2.5 sm:text-sm";

  return (
    <div className="mx-auto grid min-h-[70vh] xs:min-h-[80vh] max-w-md place-items-center px-3 py-8 xs:py-10 sm:px-6 sm:py-12">
      <div className="w-full rounded-2xl border border-white/10 bg-neutral-900 p-5 xs:p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-yellow-400 font-black text-black xs:h-10 xs:w-10">F</span>
          <span className="text-lg font-extrabold xs:text-xl">FUEL<span className="text-yellow-400">.</span></span>
        </div>
        <h1 className="mt-5 text-2xl font-black xs:mt-6 xs:text-2xl sm:text-3xl">
          {mode === "login" ? "Welcome back" : "Create account"}
        </h1>
        <p className="mt-1 text-xs text-white/60 xs:text-sm">
          {mode === "login" ? "Sign in to continue." : "Join 50,000+ athletes."}
        </p>

        {/* Tabs */}
        <div className="mt-5 grid grid-cols-2 rounded-md border border-white/10 p-1 text-xs font-semibold xs:mt-6 xs:text-sm">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setErr({}); }}
              className={`rounded py-1.5 transition xs:py-2 ${
                mode === m ? "bg-yellow-400 text-black" : "text-white/70 hover:text-white"
              }`}
            >
              {m === "login" ? "Login" : "Register"}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3 xs:mt-6 xs:space-y-3.5 sm:space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Username</label>
            <input
              className={field}
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="ironwarrior"
            />
            {err.username && <p className="mt-0.5 text-xs text-red-400">{err.username}</p>}
          </div>
          {mode === "register" && (
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Email</label>
              <input
                className={field}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@email.com"
              />
              {err.email && <p className="mt-0.5 text-xs text-red-400">{err.email}</p>}
            </div>
          )}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Password</label>
            <input
              type="password"
              className={field}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
            {err.password && <p className="mt-0.5 text-xs text-red-400">{err.password}</p>}
          </div>
          {mode === "register" && (
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Confirm Password</label>
              <input
                type="password"
                className={field}
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="••••••••"
              />
              {err.confirm && <p className="mt-0.5 text-xs text-red-400">{err.confirm}</p>}
            </div>
          )}
          <button className="w-full rounded-md bg-yellow-400 px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-black hover:bg-yellow-300 xs:py-3 xs:text-sm">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-white/50 xs:mt-6">
          By continuing you agree to our{" "}
          <Link to="#" className="text-yellow-400 hover:underline">Terms</Link>.
        </p>
      </div>
    </div>
  );
}
