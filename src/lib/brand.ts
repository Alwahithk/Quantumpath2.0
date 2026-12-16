/** The orbit mark as an SVG data URI, for generated images (Apple icon, Open Graph). */
export function brandMarkDataUri({ nucleus = "#001A3D", gap = "#FFFFFF" } = {}) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 190"><g transform="translate(120 95)" fill="none" stroke="#0A7CFF" stroke-width="22"><ellipse rx="120" ry="45.2" transform="rotate(35.3)"/><ellipse rx="120" ry="45.2" transform="rotate(-35.3)"/></g><circle cx="120" cy="95" r="25.5" fill="${nucleus}"/><circle cx="217.9" cy="164.3" r="18.5" fill="${gap}"/><circle cx="217.9" cy="164.3" r="13" fill="${nucleus}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
