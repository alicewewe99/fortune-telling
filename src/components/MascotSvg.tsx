export function MascotSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      width="124"
      height="114"
      viewBox="0 0 130 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mx-auto drop-shadow-md ${className}`}
      aria-label="小栗鼠復古占卜師插畫"
    >
      <circle cx="65" cy="58" r="46" fill="#E9C46A" fillOpacity="0.35" />
      <path
        d="M36 92 C36 76, 94 76, 94 92 L98 110 C98 114, 32 114, 32 110 Z"
        fill="#3A5A40"
        stroke="#4A3222"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M56 83 L74 83 L65 92 Z"
        fill="#E9C46A"
        stroke="#4A3222"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="65" cy="85" r="4" fill="#C8553D" stroke="#4A3222" strokeWidth="2.5" />
      <path
        d="M22 52 C35 45, 95 45, 108 52 C92 59, 38 59, 22 52 Z"
        fill="#C8553D"
        stroke="#4A3222"
        strokeWidth="4"
      />
      <path
        d="M38 48 L62 12 C64 9, 70 9, 72 13 L92 48 Z"
        fill="#C8553D"
        stroke="#4A3222"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="67" cy="30" r="5" fill="#E9C46A" stroke="#4A3222" strokeWidth="2.5" />
      <ellipse cx="65" cy="64" rx="28" ry="24" fill="#FFE8D6" stroke="#4A3222" strokeWidth="4" />
      <path
        d="M39 54 C46 47, 84 47, 91 54 C85 57, 75 51, 65 55 C55 51, 45 57, 39 54 Z"
        fill="#6E4B35"
        stroke="#4A3222"
        strokeWidth="3"
      />
      <circle cx="53" cy="65" r="3.8" fill="#4A3222" />
      <circle cx="54.2" cy="63.8" r="1.2" fill="#FFFBF0" />
      <circle cx="77" cy="65" r="3.8" fill="#4A3222" />
      <circle cx="78.2" cy="63.8" r="1.2" fill="#FFFBF0" />
      <ellipse cx="46" cy="70" rx="5.5" ry="3.2" fill="#E07A5F" fillOpacity="0.7" />
      <ellipse cx="84" cy="70" rx="5.5" ry="3.2" fill="#E07A5F" fillOpacity="0.7" />
      <path d="M61 71 Q65 75 69 71" stroke="#4A3222" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <circle cx="65" cy="100" r="10" fill="#E9C46A" stroke="#4A3222" strokeWidth="3" />
      <rect x="61.5" y="96.5" width="7" height="7" fill="#FFFBF0" stroke="#4A3222" strokeWidth="2" />
    </svg>
  );
}
