import { useState } from "react";
import { Link } from "react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { label: "Browse", href: "/browse" },
  { label: "Sell", href: "/sell" },
  { label: "How It Works", href: "/" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent bg-white/60 backdrop-blur transition-colors">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 md:px-6">
<Link to="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold">
              <span className="text-primary">KSU</span>
              <span className="text-foreground">Market</span>
            </span>
          </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/sell"
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-float transition hover:scale-[1.02] hover:bg-primary-dark active:scale-[0.98] md:inline-flex"
          >
            Sell
          </Link>
          {user ? (
            <Link
              to="/profile"
              aria-label="Profile"
              className="hidden h-9 w-9 rounded-full border-2 border-border bg-secondary text-center text-sm font-semibold leading-[calc(2.25rem-4px)] transition hover:border-primary md:block"
            >
              {user.name?.charAt(0) ?? 'A'}
            </Link>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-primary md:inline-flex"
            >
              Login
            </Link>
          )}
          <button
            className="grid h-10 w-10 place-items-center rounded-lg md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t bg-white/95 px-4 py-3 backdrop-blur md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
