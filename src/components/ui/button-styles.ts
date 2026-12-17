const variants = {
  hull: "bg-hull text-white hover:bg-hull-deep",
  white: "bg-white text-ink hover:bg-mist",
  ink: "bg-ink text-white hover:bg-cobalt",
  outline: "border border-current/40 hover:border-current",
};

export type ButtonVariant = keyof typeof variants;

export const buttonStyles = (variant: ButtonVariant) =>
  `group inline-flex min-h-13 w-fit cursor-pointer items-center justify-center gap-3 rounded-full px-7 py-3 font-semibold transition-colors duration-300 ${variants[variant]}`;
