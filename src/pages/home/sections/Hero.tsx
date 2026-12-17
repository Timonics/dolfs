import { Phone } from "lucide-react";
import { Fragment, type CSSProperties } from "react";
import vessel from "@/assets/images/vessel-bow.webp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buttonStyles } from "@/components/ui/button-styles";
import { paths } from "@/config/navigation";
import { site, toTel } from "@/config/site";
import { services } from "@/content/services";
import { supportGroups } from "@/content/vessel-support";
import { Compass } from "./Compass";
import { LagosClock } from "./LagosClock";

const headline = "Marine services across West Africa".split(" ");

const tickerItems = [
  ...services.map(({ name }) => name),
  ...supportGroups.flatMap(({ items }) => items.map(({ name }) => name)),
].filter((name) => name.length < 34);

function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {tickerItems.map((name) => (
        <li
          key={name}
          className="flex items-center gap-8 pr-8 whitespace-nowrap"
        >
          {name}
          <span className="size-1.5 rotate-45 bg-hull" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="border-t border-white/15 bg-sea/40 py-4 text-white/80 backdrop-blur-sm">
      <div className="ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="sea-gradient relative isolate flex min-h-svh flex-col overflow-hidden text-white">
      <div className="hero-vessel absolute inset-0 -z-10 lg:left-auto lg:w-[max(62vw,100svh)]">
        <div className="hero-parallax relative size-full">
          <img
            src={vessel}
            alt="Container ship under way, seen from above the bow"
            fetchPriority="high"
            className="size-full object-cover object-[50%_40%] lg:mask-[linear-gradient(to_right,transparent,black_35%)]"
          />
          <Compass className="absolute opacity-60 lg:opacity-100 top-[44%] left-1/2 aspect-square w-[min(115vw,46rem)] -translate-1/2 lg:w-[min(86svh,48rem)]" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-linear-to-t from-sea via-sea/70 to-transparent lg:hidden" />

      <div className="shell flex flex-1 flex-col justify-end pt-28 pb-10 lg:justify-center lg:pt-28 lg:pb-8">
        <h1 className="display max-w-[11ch] text-[clamp(2.75rem,min(7.4vw,10svh),7rem)]">
          {headline.map((word, i) => (
            <Fragment key={word}>
              <span className="hero-word inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span style={{ "--i": i } as CSSProperties}>{word}</span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <div className="hero-copy">
          <p className="mt-6 max-w-lg text-lg text-white/90 lg:text-xl">
            Complete chandling, supply and vessel support across Nigeria’s
            ports, with reliability, safety and speed in every operation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <ButtonLink to={paths.services}>Our services</ButtonLink>
            <a href={toTel(site.phones[0])} className={buttonStyles("outline")}>
              <Phone className="size-5" aria-hidden="true" />
              {site.phones[0]}
            </a>
          </div>
        </div>
      </div>

      <div className="shell hidden justify-end pb-6 text-sm text-white/75 lg:flex [@media(max-height:820px)]:hidden">
        <p className="flex gap-5">
          <span>Apapa, Lagos</span>
          <span className="tabular-nums">6°26′N 3°22′E</span>
          <LagosClock />
        </p>
      </div>
      <Ticker />
    </section>
  );
}
