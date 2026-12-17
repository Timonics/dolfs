import { Phone } from "lucide-react";
import { Fragment, type CSSProperties } from "react";
import vessel from "@/assets/images/vessel-bow.webp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buttonStyles } from "@/components/ui/button-styles";
import { paths } from "@/config/navigation";
import { site, toTel } from "@/config/site";
import { services } from "@/content/services";
import { supportGroups } from "@/content/vessel-support";
import { LagosClock } from "./LagosClock";

const headline = [["Fully", "supplied"], ["before", "she"], ["sails."]];

const tickerItems = [
  ...services.map(({ name }) => name),
  ...supportGroups.flatMap(({ items }) => items.map(({ name }) => name)),
].filter((name) => name.length < 34);

/** Draft marks read upward from the keel; the waterline sits between 10M and 8. */
const marksAbove = ["14M", "12", "10M"];
const marksBelow = ["8", "6M", "4"];

function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {tickerItems.map((name) => (
        <li
          key={name}
          className="flex items-center gap-8 pr-8 whitespace-nowrap"
        >
          {name}
          <span className="size-1.5 rotate-45 bg-white/70" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative bg-hull-deep py-3.5 text-white/90">
      <div className="ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** A gentle swell, two wavelengths per 200 units so the loop is seamless. */
const swell = (crest: number) =>
  `M0 20 ${Array.from({ length: 8 }, (_, i) => `Q${i * 100 + 25} ${20 - crest} ${i * 100 + 50} 20 T${i * 100 + 100} 20`).join(" ")} V40 H0Z`;

/** Two layered swells drifting along the waterline. */
function Waterline() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-full h-6 overflow-hidden lg:h-10"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 40"
        preserveAspectRatio="none"
        className="swell swell-back absolute bottom-0 h-full w-[200%] fill-hull-deep"
      >
        <path d={swell(16)} />
      </svg>
      <svg
        viewBox="0 0 800 40"
        preserveAspectRatio="none"
        className="swell absolute -bottom-px h-[75%] w-[200%] fill-hull"
      >
        <path d={swell(12)} />
      </svg>
    </div>
  );
}

function DraftMarks({
  marks,
  className,
}: {
  marks: string[];
  className: string;
}) {
  return (
    <ol
      className={`display pointer-events-none absolute right-[clamp(1rem,2.5vw,2.5rem)] hidden flex-col items-end gap-[clamp(0.6rem,2.2svh,1.4rem)] text-[clamp(0.9rem,1.2vw,1.15rem)] lg:flex ${className}`}
      aria-hidden="true"
    >
      {marks.map((mark) => (
        <li key={mark} className="flex items-center gap-2">
          <span className="h-0.5 w-3 bg-current" />
          {mark}
        </li>
      ))}
    </ol>
  );
}

/** The vessel photo framed as a brass-free, steel porthole riding the waterline. */
function Porthole() {
  return (
    <div className="absolute top-0 right-[clamp(1.25rem,9vw,9rem)] z-10 aspect-square w-(--port) -translate-y-1/2">
      <div className="porthole relative size-full rounded-full bg-[linear-gradient(145deg,#f3f6f7,#8d9ca2_45%,#e8eef0_70%,#5d6d73)] p-[7%] shadow-[0_2rem_4rem_-1rem_rgb(0_0_0/0.55)]">
        <div className="relative size-full overflow-hidden rounded-full bg-sea shadow-[inset_0_0_0_3px_rgb(0_0_0/0.35)]">
          <img
            src={vessel}
            alt="Container ship under way, seen from above the bow"
            fetchPriority="high"
            className="bob size-full scale-115 object-cover object-[50%_45%]"
          />
          <span className="absolute inset-0 rounded-full bg-[linear-gradient(160deg,rgb(255_255_255/0.3),transparent_38%)] shadow-[inset_0_0.75rem_1.5rem_rgb(0_0_0/0.45)]" />
        </div>
        <svg
          viewBox="-50 -50 100 100"
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <circle
              key={i}
              cy="-46.5"
              r="1.4"
              transform={`rotate(${i * 45 + 22.5})`}
              className="fill-slate"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden text-white [--port:clamp(10.5rem,44vw,15rem)] lg:[--port:min(30rem,32vw,48svh)]">
      <div className="sea-gradient relative flex flex-1 flex-col">
        <div className="shell flex flex-1 flex-col pt-24 pb-[calc(var(--port)/2+1.25rem)] lg:pt-30 lg:pb-14">
          <p className="hero-fade flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold tracking-[0.08em] text-white/70 uppercase">
            <span className="flex items-center gap-2.5 text-white">
              <span className="size-2 rotate-45 bg-hull-bright" aria-hidden="true" />
              Ship chandlers, Apapa
            </span>
            <span className="hidden tabular-nums sm:inline">6°26′N 3°22′E</span>
            <LagosClock />
          </p>

          <h1 className="display mt-auto pt-8 text-[clamp(2.6rem,min(11vw,10svh),8.5rem)] lg:text-[min(8.2vw,12.5svh,8.5rem)] leading-[0.95] lg:max-w-[66%] lg:pt-10">
            {headline.map((line, l) => (
              <span key={l} className="block">
                {line.map((word, w) => (
                  <Fragment key={word}>
                    <span className="hero-word inline-block overflow-hidden pb-[0.06em] align-bottom">
                      <span
                        style={
                          {
                            "--i": headline.slice(0, l).flat().length + w,
                          } as CSSProperties
                        }
                        className={
                          word === "sails." ? "text-hull-bright" : undefined
                        }
                      >
                        {word}
                      </span>
                    </span>{" "}
                  </Fragment>
                ))}
              </span>
            ))}
          </h1>
        </div>
        <DraftMarks marks={marksAbove} className="bottom-8 text-white/50" />
      </div>

      <div className="relative bg-hull">
        <Waterline />
        <Porthole />
        <DraftMarks marks={marksBelow} className="top-7 text-white/70" />

        <div className="hero-copy shell pt-[calc(var(--port)/2+1.5rem)] pb-9 lg:pt-10 lg:pb-12">
          <p className="max-w-[30rem] text-lg text-white lg:max-w-[34rem] lg:text-xl">
            Provisions, lube oils, spare parts and fresh water, brought
            alongside your vessel at any of Nigeria’s ports. One call to Dolfs
            covers the lot.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink to={paths.contact} variant="white">
              Request supplies
            </ButtonLink>
            <a href={toTel(site.phones[0])} className={buttonStyles("outline")}>
              <Phone className="size-5" aria-hidden="true" />
              {site.phones[0]}
            </a>
          </div>
        </div>
        <Ticker />
      </div>
    </section>
  );
}
