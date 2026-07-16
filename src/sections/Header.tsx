import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

const navLinks = [
  { label: "Browse", href: "#categories" },
  { label: "Sell", href: "#cta" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent bg-white/60 backdrop-blur transition-colors">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <span className="text-lg font-bold">
            <span className="text-primary">KSU</span>
            <span className="text-foreground">Market</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#cta"
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-float transition hover:scale-[1.02] hover:bg-primary-dark active:scale-[0.98] md:inline-flex"
          >
            Sell
          </a>
          <a
            aria-label="Profile"
            href="#"
            className="hidden h-9 w-9 rounded-full border-2 border-border bg-secondary text-center text-sm font-semibold leading-[calc(2.25rem-4px)] transition hover:border-primary md:block"
          >
            A
          </a>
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
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
