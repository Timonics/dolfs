interface LogoProps {
  className?: string;
}

export function LogoMark({ className }: LogoProps) {
  return (
    <svg
      viewBox="30 50 342 354"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M68 53H207C305 53 368 128 368 222C368 272 350 318 317 352C292 352 268 345 240 333C282 312 308 272 308 222C308 157 268 107 207 107H130V290C108 289 88 292 68 299Z" />
      <path d="M32 344C72 290 132 288 186 315C244 344 298 372 362 347C322 402 262 402 208 374C150 344 98 316 32 344Z" />
      <path d="M68 345C124 338 166 376 235 402H68Z" />
    </svg>
  );
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-9 w-auto" />
      <span className="title text-2xl">Dolfs</span>
    </span>
  );
}
