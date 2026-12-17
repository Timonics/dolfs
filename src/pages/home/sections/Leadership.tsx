import { ButtonLink } from "@/components/ui/ButtonLink";
import { Portrait } from "@/components/ui/Portrait";
import { paths } from "@/config/navigation";
import { team } from "@/content/team";

export function Leadership() {
  return (
    <section className="shell section">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="display reveal max-w-3xl text-[clamp(2.25rem,5.5vw,4.75rem)]">
          The people steering the course
        </h2>
        <div className="reveal shrink-0">
          <ButtonLink to={paths.team} variant="ink">
            Meet the team
          </ButtonLink>
        </div>
      </div>
      <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-3">
        {team.slice(0, 3).map((member) => (
          <li key={member.name} className="reveal">
            <Portrait member={member} />
            <h3 className="title mt-5 text-xl lg:text-2xl">{member.name}</h3>
            <p className="mt-1 text-slate">{member.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
