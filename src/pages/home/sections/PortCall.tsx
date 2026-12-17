import { useState } from "react";
import aerial from "@/assets/images/vessel-aerial.webp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { paths } from "@/config/navigation";
import { supportGroups } from "@/content/vessel-support";

/** Aerial vessel photo with a hotspot for each group of support services. */
export function PortCall() {
  const [activeId, setActiveId] = useState(supportGroups[0].id);
  const active = supportGroups.find(({ id }) => id === activeId)!;

  return (
    <section className="overflow-hidden bg-[#141414] text-white">
      <div className="shell section">
        <h2 className="display reveal relative z-10 max-w-4xl text-[clamp(2.25rem,5.5vw,4.75rem)]">
          Supported from arrival to departure
        </h2>

        <div className="relative mt-10 xl:-mt-6">
          <div className="relative -mx-[clamp(1.25rem,4vw,3rem)] xl:mr-0 xl:-ml-[calc(clamp(1.25rem,4vw,3rem)+max(0px,(100vw-84rem)/2))] xl:w-[86%]">
            <img
              src={aerial}
              alt="Container ship under way, seen from directly above"
              loading="lazy"
              width={1184}
              height={769}
              className="w-full mask-[linear-gradient(to_right,black_75%,transparent),linear-gradient(transparent,black_14%,black_86%,transparent)] mask-intersect"
            />
            {supportGroups.map((group) => {
              const isActive = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="port-call-panel"
                  onClick={() => setActiveId(group.id)}
                  onPointerEnter={(event) =>
                    event.pointerType === "mouse" && setActiveId(group.id)
                  }
                  style={{ left: `${group.spot.x}%`, top: `${group.spot.y}%` }}
                  className="absolute grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full"
                >
                  <span className="sr-only">{group.name}</span>
                  <span
                    className={`rounded-full border-[3px] border-white transition-all duration-300 ${
                      isActive
                        ? "size-9 bg-hull"
                        : "size-5 bg-ink hover:bg-cobalt"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-8 xl:absolute xl:top-1/2 xl:right-0 xl:mt-0 xl:w-[25rem] xl:-translate-y-1/2">
            <div className="flex flex-wrap gap-x-6 gap-y-1 xl:flex-col">
              {supportGroups.map(({ id, name }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === activeId}
                  aria-controls="port-call-panel"
                  onClick={() => setActiveId(id)}
                  className={`title min-h-11 w-fit cursor-pointer text-left text-lg transition-colors duration-300 xl:text-2xl ${
                    id === activeId
                      ? "text-white underline decoration-hull decoration-4 underline-offset-8"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
            <div
              id="port-call-panel"
              aria-live="polite"
              className="mt-7 min-h-64 border-t border-white/25 pt-7"
            >
              <div key={active.id} className="swap-in">
                <p className="text-lg">{active.summary}</p>
                <ul className="mt-4 space-y-2 text-white/75">
                  {active.items.map(({ name }) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-4">
              <ButtonLink to={paths.vesselSupport} variant="white">
                Vessel support
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
