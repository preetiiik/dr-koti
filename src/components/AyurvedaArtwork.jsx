/** Decorative Ayurvedic vectors, drawn on a shared square canvas. */
export default function AyurvedaArtwork({ kind = "mortar", className = "", ...rest }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`ayurveda-art ${className}`}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {kind === "mortar" && (
        <>
          <path fill="var(--clay-soft)" stroke="currentColor" d="M15 56c3 31 17 46 45 46s42-15 45-46Z" />
          <ellipse cx="60" cy="55" rx="46" ry="13" fill="var(--clay-soft)" />
          <ellipse cx="60" cy="54" rx="39" ry="8" fill="currentColor" stroke="none" />
          <path fill="var(--clay-soft)" d="m61 59 20-35c-5-4-6-8-3-11 4-5 20 1 22 7 1 4-3 7-9 6L77 61" />
          <path d="m70 55 17-27M82 15c2 4 8 7 14 7M21 66c4 19 14 29 32 31M85 91c7-4 12-12 15-22M36 103c15 6 34 6 49 0" />
          <g stroke="var(--leaf)" strokeWidth="1.4">
            <path d="M38 54c4-14 3-26-3-38M31 50C25 40 19 36 10 33M69 109c15-3 29-11 37-22" />
            <g fill="var(--leaf)" stroke="none">
              <path d="M39 37c-1-9 3-12 8-14 0 6-3 11-8 14ZM38 30c-7 0-12-4-13-9 7 0 11 3 13 9ZM36 20c0-7-4-10-9-10 1 5 4 8 9 10ZM27 43c-1-7-5-10-11-9 2 6 5 9 11 9ZM21 39c-7 1-11-2-13-6 6-1 10 1 13 6ZM88 103c-2-6-1-10 3-13 2 6 1 10-3 13ZM96 98c5 1 10-1 12-5-6-1-9 1-12 5ZM100 93c-1-6 1-10 5-12 1 5-1 9-5 12Z" />
            </g>
          </g>
        </>
      )}
      {kind === "oil" && (
        <>
          <path className="ayurveda-art__wash" d="M43 45h34l4 12c16 18 16 43-21 43S23 75 39 57Z" />
          <path d="M45 29h30v10H45zM49 39v9c0 7-12 15-15 25-6 20 5 29 26 29s32-9 26-29c-3-10-15-18-15-25v-9M44 29l-2-7h36l-3 7M37 76c14 6 32 6 46 0M42 88c4 5 9 7 16 7" />
          <path d="M60 48s-9 12-9 18a9 9 0 0 0 18 0c0-6-9-18-9-18ZM21 49s-5 7-5 10a5 5 0 0 0 10 0c0-3-5-10-5-10Z" />
          <path d="M93 31v10m-5-5h10M94 95l4 3M23 87l-4 3" />
        </>
      )}
      {kind === "lotus" && (
        <>
          <path className="ayurveda-art__wash" d="M60 82C41 71 40 49 60 25c20 24 19 46 0 57ZM60 84C33 88 17 75 14 53c25 0 40 10 46 31ZM60 84c27 4 43-9 46-31-25 0-40 10-46 31Z" />
          <path d="M60 82C41 71 40 49 60 25c20 24 19 46 0 57ZM46 67C34 61 28 48 29 36c12 3 20 10 24 18M74 67c12-6 18-19 17-31-12 3-20 10-24 18M60 84C33 88 17 75 14 53c25 0 40 10 46 31ZM60 84c27 4 43-9 46-31-25 0-40 10-46 31ZM28 95c18 6 46 6 64 0M43 104h34M60 57v25" />
          <circle cx="60" cy="14" r="2" />
          <path d="m15 32 4 4m86-4-4 4" />
        </>
      )}
      {kind === "bowl" && (
        <>
          <path className="ayurveda-art__wash" d="M21 68h78c-4 20-19 30-39 30S25 88 21 68Z" />
          <path d="M18 67h84M23 73c6 17 18 25 37 25s31-8 37-25M40 99l-3 6h46l-3-6M33 79c3 5 7 8 12 10M42 59c-8-10 7-14 0-24M59 57c-9-12 8-16 0-29M76 59c-7-9 7-13 1-22M35 67c8-9 42-9 50 0" />
          <path d="M21 47c-7-3-10-8-9-15 7 2 10 7 9 15ZM96 52c0-9 5-15 14-18 0 9-5 15-14 18Z" />
          <path d="M85 19v8m-4-4h8M25 19l3 3" />
        </>
      )}
    </svg>
  );
}
