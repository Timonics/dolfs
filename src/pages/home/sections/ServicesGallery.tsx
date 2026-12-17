import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { paths } from "@/config/navigation";
import { services } from "@/content/services";

export function ServicesGallery() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="services-heading">
      <div className="shell flex flex-col gap-5 pb-12 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="services-heading"
          className="display reveal text-[clamp(2.25rem,5.5vw,4.75rem)]"
        >
          What we do best
        </h2>
        <Link
          to={paths.services}
          viewTransition
          className="reveal w-fit py-2 text-lg font-semibold underline decoration-2 underline-offset-8 hover:text-cobalt"
        >
          All services
        </Link>
      </div>

      <ul className="flex flex-col lg:h-[min(80svh,46rem)] lg:flex-row">
        {services.map((service, index) => {
          const isActive = index === active;
          return (
            <li
              key={service.id}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`h-80 min-w-0 transition-[flex-grow] duration-700 ease-swell sm:h-96 lg:h-auto lg:basis-0 ${
                isActive ? "lg:grow-[3.2]" : "lg:grow"
              }`}
            >
              <Link
                to={`${paths.services}#${service.id}`}
                viewTransition
                className="relative isolate block size-full overflow-hidden text-white -outline-offset-8"
              >
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-sea via-sea/45 to-transparent to-75%" />
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <h3 className="title text-2xl lg:text-[1.75rem]">
                    {service.name}
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                      isActive
                        ? "lg:grid-rows-[1fr] lg:opacity-100 lg:delay-200"
                        : "lg:grid-rows-[0fr] lg:opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-white/90 lg:w-96 lg:text-lg">
                      <span className="block pt-2">{service.summary}</span>
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`absolute top-6 right-6 size-8 transition-opacity duration-500 ${
                    isActive ? "" : "lg:opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
