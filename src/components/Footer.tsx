import { useState } from "react";
import { Link } from "react-router-dom";
import { sendNewsletterEmail } from "../services/emailService";
import { useToast } from "./Toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"none" | "sent" | "failed">("none");
  const { push } = useToast();

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      push("Please enter a valid email address");
      return;
    }
    setLoading(true);
    const res = await sendNewsletterEmail(email);
    setLoading(false);

    if (res.ok) {
      setStatus("sent");
      push(`✓ Welcome email sent to ${email}`);
      setEmail("");
    } else {
      // Fallback: store the email locally so you have a record
      const list = JSON.parse(localStorage.getItem("fyf_newsletter") || "[]");
      list.push({ email, at: new Date().toISOString() });
      localStorage.setItem("fyf_newsletter", JSON.stringify(list));
      setStatus("failed");
      push("Saved locally — email service not configured yet");
    }
  };

  return (
    <footer className="mt-12 xs:mt-16 sm:mt-24 border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-4 px-3 py-6 xs:gap-5 xs:py-8 sm:px-6 sm:gap-8 sm:py-12 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-yellow-400 text-xs font-black text-black xs:h-8 xs:w-8 sm:h-9 sm:w-9 sm:text-base">F</span>
            <span className="text-sm font-extrabold xs:text-base sm:text-lg">FUEL<span className="text-yellow-400">.</span></span>
          </div>
          <p className="mt-1.5 text-xs text-white/60 xs:mt-2 xs:text-sm">
            Premium supplements & gear to power every rep.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide text-yellow-400 xs:text-[11px] sm:text-sm">Shop</h4>
          <ul className="mt-1.5 space-y-0.5 text-xs text-white/70 xs:mt-2 xs:space-y-1 xs:text-sm">
            <li><Link to="/products" className="hover:text-yellow-400">All Products</Link></li>
            <li><Link to="/products?cat=Protein" className="hover:text-yellow-400">Protein</Link></li>
            <li><Link to="/products?cat=Performance" className="hover:text-yellow-400">Performance</Link></li>
            <li><Link to="/products?cat=Gear" className="hover:text-yellow-400">Gear</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide text-yellow-400 xs:text-[11px] sm:text-sm">Company</h4>
          <ul className="mt-1.5 space-y-0.5 text-xs text-white/70 xs:mt-2 xs:space-y-1 xs:text-sm">
            <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
            <li><a href="#" className="hover:text-yellow-400">Careers</a></li>
            <li><a href="#" className="hover:text-yellow-400">Press</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide text-yellow-400 xs:text-[11px] sm:text-sm">Newsletter</h4>
          <p className="mt-1.5 text-xs text-white/60 xs:mt-2 xs:text-sm">Get 10% off your first order.</p>
          <form onSubmit={subscribe} className="mt-1.5 flex gap-1 xs:mt-2 xs:gap-1.5 sm:mt-3 sm:gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              disabled={loading}
              className="w-full rounded-md border border-white/15 bg-white/5 px-2 py-1 text-xs placeholder-white/40 focus:border-yellow-400 focus:outline-none disabled:opacity-60 xs:px-2.5 xs:py-1.5 sm:px-3 sm:py-2 sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-yellow-400 px-2 py-1 text-xs font-bold text-black hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70 xs:px-2.5 xs:py-1.5 sm:px-3 sm:py-2 sm:text-sm"
            >
              {loading ? "..." : "Join"}
            </button>
          </form>

          {status === "sent" && (
            <p className="mt-0.5 text-[9px] text-emerald-400 xs:mt-1 xs:text-[10px] sm:text-xs">
              ✓ Check your inbox for WELCOME10.
            </p>
          )}
          {status === "failed" && (
            <p className="mt-0.5 text-[9px] text-yellow-400/80 xs:mt-1 xs:text-[10px] sm:text-xs">
              Saved! (See src/services/emailService.ts)
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 py-3 text-center text-xs text-white/50 xs:py-4 sm:py-5">
        © {new Date().getFullYear()} Fuel Your Fitness · Built for CSCI390 Project Phase 2
      </div>
    </footer>
  );
}
