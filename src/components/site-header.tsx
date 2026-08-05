import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/resha-logo-trim.png.asset.json";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/products", label: "Products" },
  { to: "/business", label: "For Businesses" },
  { to: "/impact", label: "Impact" },
  { to: "/science", label: "Science" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-rule bg-background/90 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img
            src={logo.url}
            alt="Resha Technologies"
            width={1087}
            height={264}
            className="h-9 w-auto lg:h-11"
          />
          <span className="sr-only">Resha Technologies</span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="eyebrow text-foreground/70 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            search={{ topic: "business" }}
            className="eyebrow border border-primary bg-primary px-5 py-3 text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
          >
            Request Consultation
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-rule bg-background lg:hidden">
          <nav className="flex flex-col px-6 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-rule py-4 font-display text-2xl"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              search={{ topic: "business" }}
              onClick={() => setOpen(false)}
              className="eyebrow mt-6 bg-primary px-5 py-4 text-center text-primary-foreground"
            >
              Request Consultation
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
