const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");
const thumbnails = require("../src/app/resources/projectThumbnails.json");

const icons = {
  email: "M3 6h18v12H3z M3 7l9 7 9-7",
  send: "M3 11l18-7-5 16-4-6-9-3z M12 14l9-10",
  home: "M3 11l9-8 9 8 M5 10v11h14V10 M10 21v-6h4v6",
  document: "M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h8",
  package: "M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10 M7 5l10 4",
  leaf: "M19 4c1 8-2 14-9 14-3 0-5-2-5-5 0-6 6-9 14-9z M4 21L15 10",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  photo: "M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M16 8h.01",
  chat: "M3 4h18v12H9l-5 4v-4H3z M7 8h10 M7 12h6",
  bridge: "M8 8H6a4 4 0 000 8h2 M16 8h2a4 4 0 010 8h-2 M8 12h8",
  alert: "M12 3l10 18H2z M12 9v5 M12 17h.01",
  cart: "M2 4h3l3 11h11l2-8H6 M9 20h.01 M18 20h.01",
  server: "M3 4h18v6H3z M3 14h18v6H3z M7 7h.01 M7 17h.01 M12 7h5 M12 17h5",
  phone: "M5 3l4 3-2 4c2 3 4 5 7 7l4-2 3 4c-2 4-7 3-12-1S1 6 5 3z",
  card: "M3 5h18v14H3z M3 10h18 M7 15h4",
  chart: "M3 3v18h18 M7 17l5-6 4 2 5-7",
};

const palettes = {
  green: { paper: "#e9f3e9", ink: "#142f26", main: "#256348", pale: "#d0e7d6" },
  blue: { paper: "#e9f1fb", ink: "#172d49", main: "#30568c", pale: "#d2e1f4" },
  peach: { paper: "#fff1e6", ink: "#4c2625", main: "#954839", pale: "#f7daca" },
  purple: { paper: "#f0edf9", ink: "#2c2447", main: "#634f94", pale: "#e3daf6" },
};
const paletteByIcon = {
  email: "blue", send: "blue", home: "green", leaf: "green", phone: "green", package: "peach",
  document: "purple", grid: "purple", photo: "peach", chat: "purple", bridge: "blue",
  alert: "peach", cart: "green", server: "blue", card: "green", chart: "blue",
};

function escapeXml(value) {
  return value.replace(/[<>&"']/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
  })[character]);
}

function wrapLabel(label) {
  const words = label.split(" ");
  if (label.length <= 14) return [label];
  const split = words.reduce((best, _, index) =>
    index > 0 && Math.abs(words.slice(0, index).join(" ").length - label.length / 2) <
      Math.abs(words.slice(0, best).join(" ").length - label.length / 2) ? index : best, 1);
  return [words.slice(0, split).join(" "), words.slice(split).join(" ")].filter(Boolean);
}

function render({ title, icon, steps }) {
  const { paper, ink, main, pale } = palettes[paletteByIcon[icon]];
  const cards = steps.map((step, index) => {
    const x = 40 + index * 308;
    const label = wrapLabel(step);
    return `<rect x="${x}" y="244" width="264" height="164" rx="18" fill="${index === 2 ? main : "#fff"}"/>
      <text fill="${index === 2 ? "#fff" : ink}" x="${x + 22}" y="${label.length === 1 ? 336 : 316}" font-size="30" font-weight="bold">
        ${label.map((part, row) => `<tspan x="${x + 22}" dy="${row ? 36 : 0}">${escapeXml(part)}</tspan>`).join("")}
      </text>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="505" viewBox="0 0 960 505">
    <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.2" fill="${main}" opacity=".2"/></pattern></defs>
    <rect width="960" height="505" fill="${paper}"/>
    <rect width="960" height="505" fill="url(#dots)"/>
    <path d="M0 461h960" stroke="${pale}" stroke-width="2"/>
    <g font-family="Arial, sans-serif">
      <rect x="40" y="42" width="72" height="72" rx="17" fill="${main}"/>
      <path d="${icons[icon]}" transform="translate(54 56) scale(1.83)" stroke="white" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <text x="40" y="191" font-size="60" letter-spacing="-2.2" font-weight="bold" fill="${ink}">${escapeXml(title)}</text>
      <path d="M311 326h29m-10-10 10 10-10 10M619 326h29m-10-10 10 10-10 10" fill="none" stroke="${main}" stroke-width="3" stroke-linejoin="round"/>
      ${cards}
    </g>
  </svg>`;
}

async function main() {
  const output = path.join(__dirname, "..", "public", "work", "thumbnails");
  await fs.mkdir(output, { recursive: true });
  for (const [slug, details] of Object.entries(thumbnails)) {
    await sharp(Buffer.from(render(details))).webp({ quality: 88 }).toFile(path.join(output, slug + ".webp"));
  }
  console.log(`Generated ${Object.keys(thumbnails).length} project thumbnails.`);
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
