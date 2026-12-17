import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { PageMeta } from "@/components/ui/PageMeta";
import { Portrait } from "@/components/ui/Portrait";
import { paths } from "@/config/navigation";
import { team, type TeamMember } from "@/content/team";

const [lead, ...members] = team;

function Bio({
  member,
  className = "text-slate",
}: {
  member: TeamMember;
  className?: string;
}) {
  return (
    <div className={`mt-5 max-w-xl space-y-4 ${className}`}>
      {member.bio.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageMeta
        title="Our team"
        description="Meet the leadership of Dolfs Shipping: professionals with real hands-on knowledge of Nigeria’s marine industry."
      />
      <PageHeader
        tone="cobalt"
        title="Meet the crew steering the course"
        intro="The strength of Dolfs Shipping lies in the experience and integrity of its leadership: professionals with real hands-on knowledge of Nigeria’s marine industry."
      />

      <section aria-label="Leadership">
        <div className="bg-cobalt pb-20 text-white lg:pb-28">
          <article className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Portrait member={lead} className="aspect-4/5 lg:col-span-5" />
            <div className="lg:col-span-7 lg:self-end">
              <h2 className="display text-[clamp(2.1rem,4vw,3.75rem)]">
                {lead.name}
              </h2>
              <p className="mt-4 text-lg font-semibold">
                {lead.role}
              </p>
              <Bio member={lead} className="text-lg text-white/90" />
            </div>
          </article>
        </div>

        <ul className="shell section grid gap-x-10 gap-y-20 md:grid-cols-2 lg:gap-x-16">
          {members.map((member) => (
            <li key={member.name} className="reveal">
              <Portrait member={member} className="aspect-square" />
              <h2 className="title mt-7 text-2xl lg:text-3xl">{member.name}</h2>
              <p className="mt-2 font-semibold text-cobalt">{member.role}</p>
              <Bio member={member} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sea text-white">
        <div className="shell section">
          <h2 className="display reveal max-w-5xl text-[clamp(2.25rem,5.5vw,4.75rem)]">
            Our people are our strongest vessel
          </h2>
          <div className="mt-12 grid gap-8 text-lg text-white/85 lg:grid-cols-2 lg:gap-16">
            <p className="reveal">
              At Dolfs Shipping, teamwork isn’t a buzzword, it’s our lifeline.
              Every team member is trained to uphold safety, discipline, and
              collaboration.
            </p>
            <p className="reveal">
              Continuous training, respect for procedure, and open communication
              define our success both on deck and in the office.
            </p>
          </div>
        </div>
      </section>

      <section className="shell section flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="display reveal text-[clamp(2.1rem,4vw,3.75rem)]">
            Join the crew
          </h2>
          <p className="reveal mt-4 text-lg text-slate">
            Help shape the future of marine logistics.
          </p>
        </div>
        <div className="reveal">
          <ButtonLink to={`${paths.contact}?subject=Job application`}>
            Send an application
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
