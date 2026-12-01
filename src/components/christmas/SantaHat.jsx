// Gorro navideño para poner sobre la foto de perfil.
function SantaHat({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 100"
      className={`pointer-events-none select-none drop-shadow-lg ${className}`}
    >
      {/* Cuerpo del gorro */}
      <path
        d="M14 78 C 26 40, 52 12, 86 14 C 104 15, 112 30, 108 48 C 100 36, 90 32, 82 40 C 76 50, 84 66, 92 78 Z"
        fill="#dc2626"
      />
      <path
        d="M30 74 C 40 46, 60 24, 84 22"
        fill="none"
        stroke="#b91c1c"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Borde blanco */}
      <rect x="6" y="70" width="96" height="18" rx="9" fill="#f8fafc" />
      {/* Pompón */}
      <circle cx="108" cy="52" r="10" fill="#f8fafc" />
    </svg>
  );
}

export default SantaHat;
