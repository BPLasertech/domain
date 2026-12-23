// Redrawn from the business card. Replace with the original vector file if one turns up.
export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 372 76" role="img" aria-label="BP LaserTech">
      <text x="2" y="59" fontSize="70" fontWeight="900" textLength="116" lengthAdjust="spacingAndGlyphs" fill="#fff">BP</text>
      <text x="120" y="51" fontSize="46" fontWeight="800" textLength="214" lengthAdjust="spacingAndGlyphs" fill="#ff2a2f">LaserTech</text>
      <path d="M88 60 340 57.5v4z" fill="#ff2a2f" />
      <path
        d="m346 36 2.5 15.5L358 44l-6 11 18 4.500-18 4.500 6 11-9.500-6.500L346 76l-2.500-7.500L334 75l6-11-14-4.500 14-4.500-6-11 9.500 7.500z"
        fill="#ff2a2f"
      />
    </svg>
  );
}
