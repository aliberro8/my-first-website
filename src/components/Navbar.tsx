import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2.5 xs:px-4 xs:py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-1.5 xs:gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-md bg-yellow-400 text-sm font-black text-black xs:h-9 xs:w-9 sm:text-base">F</span>
          <span className="text-base font-extrabold tracking-tight xs:text-lg sm:text-lg">
            FUEL<span className="text-yellow-400">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex md:gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-xs font-semibold uppercase tracking-wide transition sm:text-sm ${
                  isActive ? "text-yellow-400" : "text-white/80 hover:text-yellow-400"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex md:gap-3">
          {user ? (
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs text-white/70 sm:text-sm">
                Hi, <span className="font-semibold text-yellow-400">{user.username}</span>
              </span>
              <button
                onClick={() => { logout(); nav("/"); }}
                className="rounded-md border border-white/20 px-2.5 py-1 text-xs font-medium hover:border-yellow-400 hover:text-yellow-400 sm:px-3 sm:py-1.5 sm:text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold hover:border-yellow-400 hover:text-yellow-400 sm:px-4 sm:text-sm"
            >
              Login
            </Link>
          )}
          <Link
            to="/cart"
            className="relative rounded-md bg-yellow-400 px-3 py-1.5 text-xs font-bold text-black hover:bg-yellow-300 sm:px-4 sm:text-sm"
          >
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden inline-flex flex-col gap-1 p-1.5 xs:gap-1.5 xs:p-2"
        >
          <span className={`block h-0.5 w-5 bg-white transition xs:w-6 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-5 bg-white transition xs:w-6 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-5 bg-white transition xs:w-6 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-black md:hidden">
          <div className="space-y-0.5 px-3 py-2 xs:px-4 xs:py-3 sm:space-y-1 sm:px-6">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-2 py-1.5 text-xs font-semibold uppercase xs:px-3 xs:py-2 sm:px-4 sm:py-2 sm:text-sm ${
                    isActive ? "bg-yellow-400/10 text-yellow-400" : "text-white/80 hover:bg-white/5"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex gap-1.5 pt-1.5 xs:gap-2 xs:pt-2 sm:gap-2 sm:pt-3">
              {user ? (
                <button
                  onClick={() => { logout(); setOpen(false); nav("/"); }}
                  className="flex-1 rounded-md border border-white/20 px-2 py-1.5 text-xs font-semibold xs:px-3 xs:py-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-md border border-white/20 px-2 py-1.5 text-center text-xs font-semibold xs:px-3 xs:py-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  Login
                </Link>
              )}
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md bg-yellow-400 px-2 py-1.5 text-center text-xs font-bold text-black xs:px-3 xs:py-2 sm:px-4 sm:py-2 sm:text-sm"
              >
                Cart {count > 0 && `(${count})`}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
