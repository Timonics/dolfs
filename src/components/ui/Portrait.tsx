import type { TeamMember } from "@/content/team";

/** One tonal treatment, so photos from different sources sit together. */
export function Portrait({
  member,
  className = "aspect-4/5",
}: {
  member: TeamMember;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden bg-[#c9d6e2] ${className}`}>
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="size-full object-cover object-top mix-blend-multiply grayscale"
        style={
          member.crop && {
            scale: member.crop.scale,
            transformOrigin: member.crop.origin,
          }
        }
      />
    </div>
  );
}
