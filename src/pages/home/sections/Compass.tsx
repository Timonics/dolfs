/** Bearing ring drawn around the vessel; turns as the page scrolls. */
const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
const cardinals = ["N", "E", "S", "W"];

export function Compass({ className = "" }: { className?: string }) {
  return (
    <div
      className={`compass pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="-100 -100 200 200" className="compass-dial size-full">
        <circle
          r="96"
          fill="none"
          stroke="white"
          strokeOpacity=".35"
          strokeWidth=".3"
        />
        <circle
          r="70"
          fill="none"
          stroke="white"
          strokeOpacity=".18"
          strokeWidth=".3"
          strokeDasharray="1 2"
        />
        {ticks.map((deg) => (
          <line
            key={deg}
            y1={-96}
            y2={deg % 30 ? -93 : -89}
            stroke="white"
            strokeOpacity={deg % 30 ? 0.35 : 0.7}
            strokeWidth={deg % 90 ? 0.3 : 0.6}
            transform={`rotate(${deg})`}
          />
        ))}
        {ticks
          .filter((deg) => deg % 30 === 0 && deg % 90 !== 0)
          .map((deg) => (
            <text
              key={deg}
              y={-82}
              transform={`rotate(${deg})`}
              fill="white"
              fillOpacity=".55"
              fontSize="4"
              textAnchor="middle"
            >
              {String(deg).padStart(3, "0")}
            </text>
          ))}
        {cardinals.map((label, i) => (
          <text
            key={label}
            y={-80}
            transform={`rotate(${i * 90})`}
            fill={label === "N" ? "#ff5a36" : "white"}
            fontSize="7"
            fontWeight="700"
            textAnchor="middle"
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}
