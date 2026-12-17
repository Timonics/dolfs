import aerial from "@/assets/images/vessel-aerial.webp";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageMeta } from "@/components/ui/PageMeta";
import { supportGroups } from "@/content/vessel-support";

export default function VesselSupportPage() {
  return (
    <>
      <PageMeta
        title="Vessel support"
        description="Marine agency and operational support in Nigeria: port clearance, docking, crew changes, bunkering, repairs, underwater cleaning and waste disposal."
      />
      <PageHeader
        image={aerial}
        title="From arrival to departure"
        intro="Marine agency and operational support that keeps vessels running smoothly, safely and efficiently. Every aspect of your vessel’s stay is handled with care and compliance."
      />

      <div className="shell section space-y-24 lg:space-y-36">
        {supportGroups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="grid gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="display text-[clamp(2.1rem,4vw,3.75rem)] hyphens-auto">
                  {group.name}
                </h2>
                <p className="mt-5 max-w-sm text-lg text-slate">
                  {group.summary}
                </p>
              </div>
            </div>
            <ul className="lg:col-span-7">
              {group.items.map(({ name, icon: Icon, description }) => (
                <li
                  key={name}
                  className="reveal flex gap-5 border-t border-ink/20 py-8 sm:gap-8"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-cobalt text-white">
                    <Icon
                      className="size-6"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h3 className="title text-xl lg:text-2xl">{name}</h3>
                    <p className="mt-2 max-w-xl text-slate">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
