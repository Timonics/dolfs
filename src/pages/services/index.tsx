import fenders from "@/assets/images/services/fenders-barges.webp";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageMeta } from "@/components/ui/PageMeta";
import { additionalServices, services } from "@/content/services";

export default function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Ship chandling, lube oils, spare parts, fenders and barges, fresh water, waste removal, tank washing and catering for vessels in Nigeria’s ports."
      />
      <PageHeader
        image={fenders}
        title="Everything a vessel needs"
        intro="Our operations span the full spectrum of marine and shipping logistics, from offshore support to chandling and vessel management."
      />

      <div>
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className="grid -scroll-mt-10 even:bg-mist lg:min-h-[42rem] lg:grid-cols-2"
          >
            <div
              className={`relative min-h-80 overflow-hidden sm:min-h-112 ${index % 2 ? "lg:order-2" : ""}`}
            >
              <img
                src={service.image}
                alt=""
                loading="lazy"
                className="drift absolute inset-0 size-full object-cover"
              />
            </div>
            <div
              className={`flex flex-col justify-center px-[clamp(1.25rem,4vw,3rem)] py-14 lg:px-16 xl:px-24 ${
                index % 2
                  ? "lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]"
                  : "lg:pr-[max(3rem,calc((100vw-84rem)/2+3rem))]"
              }`}
            >
              <h2 className="display reveal text-[clamp(2.1rem,4vw,3.75rem)]">
                {service.name}
              </h2>
              <p className="reveal mt-6 max-w-xl text-lg text-slate">
                {service.description}
              </p>
              <ul className="reveal mt-8 grid max-w-xl grid-cols-2 gap-x-8">
                {service.supplies.map((item) => (
                  <li
                    key={item}
                    className="border-t border-ink/20 py-3 font-semibold"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-sea text-white">
        <div className="shell section">
          <h2 className="display reveal max-w-3xl text-[clamp(2.25rem,5.5vw,4.75rem)]">
            Additional marine solutions
          </h2>
          <ul className="mt-14">
            {additionalServices.map(({ name, icon: Icon, description }) => (
              <li
                key={name}
                className="reveal grid gap-x-8 gap-y-3 border-t border-white/25 py-8 md:grid-cols-[3rem_1fr_1fr]"
              >
                <Icon
                  className="size-8"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="title text-xl lg:text-2xl">{name}</h3>
                <p className="text-white/80">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell section">
        <p className="title reveal max-w-5xl text-[clamp(1.6rem,3.6vw,3.25rem)]">
          Every project we handle reflects our promise: dependable delivery,
          safety-first execution, and top-tier service across every tide.
        </p>
      </section>
    </>
  );
}
