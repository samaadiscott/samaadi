export default function ArtPattern() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 520" className="h-full w-full" fill="none">
      <defs>
        <pattern id="art-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#171717" fillOpacity=".22" />
          <path d="M22 16v12M16 22h12" stroke="#CF1C25" strokeOpacity=".42" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="520" height="520" fill="url(#art-grid)" />
      <circle cx="360" cy="170" r="116" stroke="#CF1C25" strokeWidth="2" strokeOpacity=".72" />
      <circle cx="360" cy="170" r="82" stroke="#171717" strokeWidth="1.5" strokeOpacity=".42" />
      <circle cx="360" cy="170" r="48" fill="#F2C94C" fillOpacity=".72" />
      <path d="M70 380 190 260l90 90 76-76 94 94" stroke="#164E63" strokeWidth="3" strokeOpacity=".65" />
      <path d="M70 410h380" stroke="#171717" strokeWidth="2" strokeOpacity=".35" />
      <path d="M105 70v90M60 115h90" stroke="#CF1C25" strokeWidth="3" />
    </svg>
  );
}
