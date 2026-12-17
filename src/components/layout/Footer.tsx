import { Link, useLocation } from "react-router";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LogoMark } from "@/components/ui/Logo";
import { navigation, paths } from "@/config/navigation";
import { site, toTel } from "@/config/site";

const linkStyles =
  "inline-flex min-h-8 items-center underline-offset-4 hover:underline";

export function Footer() {
  const onContactPage = useLocation().pathname === paths.contact;

  return (
    <footer className="overflow-hidden bg-sea text-white">
      {!onContactPage && (
        <div className="bg-cobalt">
          <div className="shell section flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="display reveal max-w-3xl text-[clamp(2.25rem,5.5vw,4.75rem)]">
              Need reliable marine support?
            </h2>
            <div className="reveal max-w-sm">
              <p className="mb-7 text-lg text-white/90">
                Tell us the vessel, the port and what you need. Our team is
                ready to assist.
              </p>
              <ButtonLink to={paths.contact} variant="white">
                Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      )}

      <div className="shell grid gap-12 pt-20 pb-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="title text-xl">{site.legalName}</p>
          <p className="mt-4 text-white/75">
            Ship chandling, supply and vessel support across Nigeria’s ports.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 font-semibold">Company</h2>
          <ul className="text-white/75">
            {[...navigation, { label: "Contact", to: paths.contact }].map(
              ({ label, to }) => (
                <li key={to}>
                  <Link to={to} viewTransition className={linkStyles}>
                    {label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-semibold">Call</h2>
          <ul className="text-white/75">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={toTel(phone)} className={linkStyles}>
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-semibold">Visit</h2>
          <address className="leading-8 text-white/75 not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {site.social.map(({ label, href }) => (
            <a key={href} href={href} className={linkStyles}>
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className="shell flex items-end justify-between gap-6 pb-8">
        <p className="text-sm text-white/75">
          &copy; {new Date().getFullYear()} Dolfs. All rights reserved.
        </p>
        <LogoMark className="h-16 w-auto lg:h-24" />
      </div>
    </footer>
  );
}
