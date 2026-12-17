import type { ReactNode } from "react";

const tones = {
  sea: "bg-sea",
  cobalt: "bg-cobalt",
  hull: "bg-hull",
};

interface PageHeaderProps {
  title: string;
  intro: string;
  tone?: keyof typeof tones;
  /** Optional photo, shown full-bleed behind the copy. */
  image?: string;
  children?: ReactNode;
}

export function PageHeader({
  title,
  intro,
  tone = "sea",
  image,
  children,
}: PageHeaderProps) {
  return (
    <header
      className={`relative isolate overflow-hidden text-white ${tones[tone]}`}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="hero-vessel absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-sea via-sea/55 to-sea/40" />
        </>
      )}
      <div
        className={`shell hero-copy flex flex-col justify-end pt-40 pb-16 lg:pb-24 ${image ? "min-h-[85svh]" : ""}`}
      >
        <h1 className="display max-w-5xl text-[clamp(2.5rem,7vw,6.25rem)]">
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-white/90 lg:text-xl">
          {intro}
        </p>
        {children}
      </div>
    </header>
  );
}
