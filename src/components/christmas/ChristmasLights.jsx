// Guirnalda de luces que cuelga bajo la barra de navegación.
const COLORS = ["#ef4444", "#22c55e", "#facc15", "#3b82f6", "#ec4899"];
const BULBS = 28;

function ChristmasLights() {
  return (
    <div
      aria-hidden="true"
      className="xmas-lights absolute left-0 top-full w-full h-6 pointer-events-none overflow-hidden"
    >
      {/* Cable ondulado */}
      <svg
        className="absolute top-0 left-0 w-full h-4"
        viewBox="0 0 100 4"
        preserveAspectRatio="none"
      >
        <path
          d={Array.from({ length: BULBS }, (_, i) => {
            const step = 100 / BULBS;
            const x = i * step;
            return `${i === 0 ? "M0 0.5" : ""} Q${x + step / 2} 3.2 ${x + step} 0.5`;
          }).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.25"
          vectorEffect="non-scaling-stroke"
          className="text-slate-400 dark:text-slate-600"
        />
      </svg>

      <ul className="relative flex justify-around w-full">
        {Array.from({ length: BULBS }, (_, i) => (
          <li
            key={i}
            className="xmas-bulb"
            style={{
              "--bulb-color": COLORS[i % COLORS.length],
              animationDelay: `${(i % 4) * 0.45}s`,
            }}
          />
        ))}
      </ul>
    </div>
  );
}

export default ChristmasLights;
