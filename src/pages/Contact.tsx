import { useState } from "react";
import { useToast } from "../components/Toast";

export default function Contact() {
  const { push } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    push("Message sent! We'll reply within 24h.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const field =
    "w-full rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs placeholder-white/40 focus:border-yellow-400 focus:outline-none xs:px-3 xs:py-2 sm:py-2.5 sm:text-sm";

  return (
    <div className="mx-auto max-w-6xl px-3 py-6 xs:py-8 sm:py-12 sm:px-6 lg:px-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-sm">Get In Touch</p>
      <h1 className="mt-1 text-xl font-black xs:text-2xl sm:text-4xl md:text-5xl">Contact Us</h1>
      <p className="mt-1.5 max-w-2xl text-xs text-white/70 xs:mt-2 xs:text-sm sm:mt-2">
        Got a question? Drop us a line.
      </p>

      <div className="mt-4 grid gap-4 xs:mt-5 xs:gap-5 sm:mt-10 sm:gap-10 lg:grid-cols-3">
        {/* Info */}
        <div className="space-y-2.5 xs:space-y-3 sm:space-y-5 lg:col-span-1">
          <div className="flex gap-2 rounded-xl border border-white/10 bg-neutral-900 p-2.5 xs:gap-3 xs:p-3 sm:gap-4 sm:p-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-yellow-400/10 text-lg xs:h-10 xs:w-10 sm:h-11 sm:w-11 sm:text-xl">📍</div>
            <div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-xs">Visit</div>
              <div className="text-xs text-white/85 xs:text-sm">123 Iron St, Beirut</div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-neutral-900 p-2.5 xs:p-3 sm:p-4">
            <div className="flex gap-2 xs:gap-3 sm:gap-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-yellow-400/10 text-lg xs:h-10 xs:w-10 sm:h-11 sm:w-11 sm:text-xl">📞</div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-xs">Call / WhatsApp</div>
                <div className="mt-0.5 space-y-0.5 text-xs text-white/85 xs:text-sm">
                  <div>70-111010</div>
                  <div>76-841455</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 rounded-xl border border-white/10 bg-neutral-900 p-2.5 xs:gap-3 xs:p-3 sm:gap-4 sm:p-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-yellow-400/10 text-lg xs:h-10 xs:w-10 sm:h-11 sm:w-11 sm:text-xl">✉️</div>
            <div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-xs">Email</div>
              <div className="text-xs text-white/85 xs:text-sm">support@fuelyourfitness.com</div>
            </div>
          </div>

          <div className="flex gap-2 rounded-xl border border-white/10 bg-neutral-900 p-2.5 xs:gap-3 xs:p-3 sm:gap-4 sm:p-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-yellow-400/10 text-lg xs:h-10 xs:w-10 sm:h-11 sm:w-11 sm:text-xl">🕐</div>
            <div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-xs">Hours</div>
              <div className="text-xs text-white/85 xs:text-sm">Mon–Sat · 9am – 9pm</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="rounded-xl border border-white/10 bg-neutral-900 p-3 xs:p-4 sm:p-6 lg:col-span-2">
          <div className="grid gap-2 xs:gap-2.5 sm:gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Name</label>
              <input
                className={field}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
              {errors.name && <p className="mt-0.5 text-xs text-red-400">{errors.name}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Email</label>
              <input
                className={field}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@email.com"
              />
              {errors.email && <p className="mt-0.5 text-xs text-red-400">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Phone (optional)</label>
              <input
                className={field}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="70-111010"
              />
            </div>
          </div>
          <div className="mt-2 xs:mt-2.5 sm:mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Subject</label>
            <input
              className={field}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="How can we help?"
            />
            {errors.subject && <p className="mt-0.5 text-xs text-red-400">{errors.subject}</p>}
          </div>
          <div className="mt-2 xs:mt-2.5 sm:mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Message</label>
            <textarea
              rows={4}
              className={field}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us more..."
            />
            {errors.message && <p className="mt-0.5 text-xs text-red-400">{errors.message}</p>}
          </div>
          <button className="mt-3 w-full rounded-md bg-yellow-400 px-3 py-2 text-xs font-bold uppercase tracking-wide text-black hover:bg-yellow-300 xs:mt-4 xs:py-2.5 sm:mt-5 sm:w-auto sm:px-6 sm:py-3 sm:text-sm">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
