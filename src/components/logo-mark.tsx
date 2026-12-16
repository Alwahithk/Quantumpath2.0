/**
 * The QuantumPath orbit mark: two crossing orbits, a nucleus and an
 * orbiting particle. Geometry traced from the official logo artwork.
 * `gap` is the colour of the thin ring around the particle and should
 * match the background the mark sits on.
 */
export const brandColors = { blue: "#0A7CFF", navy: "#001A3D" } as const;

export function LogoMark({
  className,
  gap = "#ffffff",
  nucleus = brandColors.navy,
  title,
}: {
  className?: string;
  gap?: string;
  nucleus?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 190"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <g transform="translate(120 95)" fill="none" stroke={brandColors.blue} strokeWidth="22">
        <ellipse rx="120" ry="45.2" transform="rotate(35.3)" />
        <ellipse rx="120" ry="45.2" transform="rotate(-35.3)" />
      </g>
      <circle cx="120" cy="95" r="25.5" fill={nucleus} />
      <circle cx="217.9" cy="164.3" r="18.5" fill={gap} />
      <circle cx="217.9" cy="164.3" r="13" fill={nucleus} />
    </svg>
  );
}
