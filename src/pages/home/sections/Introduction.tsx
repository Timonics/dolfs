import crew from "@/assets/images/about/quayside-crew.webp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { paths } from "@/config/navigation";
import { company } from "@/content/company";

export function Introduction() {
  return (
    <section className="shell section grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-6">
        <h2 className="display reveal text-[clamp(2.25rem,4.6vw,4.25rem)]">
          Anchored in integrity, powered by expertise
        </h2>
        <p className="reveal mt-8 max-w-xl text-lg text-slate lg:text-xl">
          {company.intro}
        </p>
        <div className="reveal mt-9">
          <ButtonLink to={paths.about} variant="ink">
            About Dolfs
          </ButtonLink>
        </div>
      </div>
      <figure className="reveal overflow-hidden lg:col-span-6 lg:-mr-[calc(clamp(1.25rem,4vw,3rem)+max(0px,(100vw-84rem)/2))]">
        <img
          src={crew}
          alt="Dolfs team and visiting crew in life jackets on the quayside"
          loading="lazy"
          className="drift aspect-5/4 w-full object-cover"
        />
      </figure>
    </section>
  );
}
