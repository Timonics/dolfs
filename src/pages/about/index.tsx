import crew from "@/assets/images/about/quayside-crew.webp";
import portrait from "@/assets/images/about/quayside-portrait.webp";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageMeta } from "@/components/ui/PageMeta";
import { company } from "@/content/company";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About us"
        description="Dolfs is a marine logistics company focused on delivering consistent, dependable support to vessels across Lagos and beyond."
      />
      <PageHeader
        tone="cobalt"
        title="Practical maritime experience, done right"
        intro="Dolfs is a marine logistics company delivering consistent, dependable support to vessels across Lagos and beyond: safely, efficiently, and with full transparency."
      />

      <div className="bg-linear-to-b from-cobalt from-50% to-white to-50%">
        <div className="shell">
          <div className="overflow-hidden">
            <img
              src={crew}
              alt="Dolfs team and visiting crew in life jackets on the quayside"
              className="drift aspect-4/3 w-full object-cover object-[50%_60%] md:aspect-21/10"
            />
          </div>
        </div>
      </div>

      <section className="shell section grid gap-8 lg:grid-cols-12">
        <h2 className="display reveal text-[clamp(2.25rem,4.6vw,4.25rem)] lg:col-span-5">
          Who we are
        </h2>
        <div className="space-y-6 text-lg text-slate lg:col-span-7">
          {company.whoWeAre.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`reveal ${index === 0 ? "text-xl font-medium text-ink lg:text-[1.65rem] lg:leading-snug" : "max-w-2xl"}`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="shell section grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal overflow-hidden lg:col-span-5">
            <img
              src={portrait}
              alt="Dolfs representative with four visiting crew members at the quay"
              loading="lazy"
              className="drift aspect-3/4 w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="display reveal text-[clamp(2.25rem,4.6vw,4.25rem)]">
              Our story
            </h2>
            <div className="mt-8 max-w-2xl space-y-6 text-lg text-slate">
              {company.story.map((paragraph) => (
                <p key={paragraph} className="reveal">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sea text-white">
        <div className="shell section">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            {[
              { heading: "Our mission", text: company.mission },
              { heading: "Our vision", text: company.vision },
            ].map(({ heading, text }) => (
              <div key={heading} className="reveal">
                <h2 className="text-lg text-white/75">{heading}</h2>
                <p className="title mt-4 text-[clamp(1.6rem,2.8vw,2.5rem)]">
                  {text}
                </p>
              </div>
            ))}
          </div>
          <h2 className="reveal mt-24 text-lg text-white/75 lg:mt-32">
            Our values
          </h2>
          <ul className="mt-4">
            {company.values.map((value) => (
              <li
                key={value}
                className="display reveal border-t border-white/25 py-5 text-[clamp(2rem,7vw,6.5rem)]"
              >
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
