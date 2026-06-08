import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExternalLink } from "@/components/external-link";
import { CONTACT_LINKS } from "@/lib/contacts";

const links = [
  { to: "/", label: "Главная" },
  { to: "/articles", label: "Статьи" },
  { to: "/clinical-notes", label: "Клинические наблюдения" },
  { to: "/journal", label: "Журнал" },
  { to: "/about", label: "Обо мне" },
];

export function SiteNav() {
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-background/80 border-b border-rule"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-6 py-5 md:px-12 lg:gap-4">
        <Link
          to="/"
          className="group flex min-w-0 max-w-[calc(100%-2.5rem)] shrink items-center gap-2 whitespace-nowrap sm:gap-3 lg:max-w-[36%] xl:max-w-none"
        >
          <span className="font-display text-display-logo-mark shrink-0 tracking-tight">
            А.С.
          </span>
          <span className="text-display-logo-name uppercase tracking-[0.2em] text-muted-foreground">
            Artem Sviridenko
          </span>
        </Link>

        <nav className="relative z-10 hidden shrink-0 items-center gap-5 lg:flex xl:gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[12px] tracking-wide text-foreground/70 transition-colors hover:text-foreground xl:text-[13px]"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
          <ExternalLink
            href={CONTACT_LINKS.telegram.href}
            className="group relative z-10 inline-flex shrink-0 items-center gap-2 border border-foreground px-3 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors hover:bg-foreground hover:text-background xl:px-4 xl:text-[12px]"
          >
            Telegram
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </ExternalLink>
        </nav>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 shrink-0 lg:hidden"
        >
          <div className="flex h-6 w-6 flex-col justify-center gap-1.5">
            <span className={`h-px bg-foreground transition-all ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px bg-foreground transition-all ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="relative z-10 border-t border-rule bg-background lg:hidden">
          <nav className="flex flex-col px-6 py-6">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-display py-3 text-3xl"
              >
                {l.label}
              </Link>
            ))}
            <ExternalLink
              href={CONTACT_LINKS.telegram.href}
              className="mt-4 inline-flex items-center justify-between border border-foreground px-4 py-3 text-[12px] uppercase tracking-[0.18em]"
            >
              Telegram <span>→</span>
            </ExternalLink>
          </nav>
        </div>
      )}
    </header>
  );
}
