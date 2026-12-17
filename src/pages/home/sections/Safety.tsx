import { company } from "@/content/company";

export function Safety() {
  const { pledge, description } = company.safety;

  return (
    <section className="relative overflow-hidden bg-hull text-white">
      <div className="shell section">
        <h2 className="display text-[clamp(2.4rem,9.4vw,9rem)]">
          {pledge.map((line) => (
            <span key={line} className="haul block">
              {line}
            </span>
          ))}
        </h2>
        <p className="reveal mt-12 max-w-xl text-lg lg:ml-auto lg:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}
