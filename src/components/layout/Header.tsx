import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { Logo } from "@/components/ui/Logo";
import { navigation, paths } from "@/config/navigation";
import { site, toTel } from "@/config/site";

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return scrolled;
}

export function Header() {
  const scrolled = useScrolled();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,padding] duration-500 ${
        scrolled ? "bg-sea py-3" : "py-6"
      }`}
    >
      <div className="shell flex items-center justify-between gap-6">
        <Link to={paths.home} viewTransition aria-label="Dolfs, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navigation.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              viewTransition
              className="relative py-2 font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {label}
            </NavLink>
          ))}
          <Link
            to={paths.contact}
            viewTransition
            className="rounded-full bg-white px-6 py-2.5 font-semibold text-ink transition-colors duration-300 hover:bg-mist"
          >
            Contact us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-label="Open menu"
          className="-mr-2 grid size-11 cursor-pointer place-items-center lg:hidden"
        >
          <Menu className="size-7" />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none bg-cobalt text-white"
      >
        <div className="shell flex min-h-full flex-col py-6">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="-mr-2 grid size-11 cursor-pointer place-items-center"
            >
              <X className="size-7" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto flex flex-col py-10">
            {[
              { label: "Home", to: paths.home },
              ...navigation,
              { label: "Contact", to: paths.contact },
            ].map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end
                onClick={closeMenu}
                className="display py-2.5 text-[clamp(2rem,10vw,3.5rem)] aria-[current=page]:underline aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8"
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <a
            href={toTel(site.phones[0])}
            className="flex min-h-11 items-center gap-3 text-lg font-semibold"
          >
            <Phone className="size-5" aria-hidden="true" />
            {site.phones[0]}
          </a>
        </div>
      </dialog>
    </header>
  );
}
