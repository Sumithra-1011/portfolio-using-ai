// Every image/icon used by the design, exported from Figma (file pr49ykAsBKAB8sF3lIt1vV, node 227:1007).
// key -> [local file name, Figma asset hash]. Run `npm run assets` to download them into /public/assets.
export const ASSET_BASE = 'https://www.figma.com/api/mcp/asset/b2227ffe-6b92-480e-b407-185f5399d40b';

export const FILES = {
  // photos / mockups (png)
  linkedin: ['linkedin.png', '58a466be7e87c2e0.png'],
  behance: ['behance.png', '2fa71bd0fbfd1aff.png'],
  portrait: ['portrait.png', '695eed4940d26929.png'],
  phoneA: ['phone-a.png', '07126fe166db96ab.png'],
  phoneB: ['phone-b.png', 'baf41d0659187447.png'],
  phoneC: ['phone-c.png', '26a19cf66e2e27d4.png'],
  pixelL: ['pixel-left.png', 'a6e50f152d7bc372.png'],
  pixelC: ['pixel-center.png', '511fc545c2753163.png'],
  pixelR: ['pixel-right.png', '55588513a7a366dd.png'],
  financeSite: ['finance-website.png', 'e6ffe0bf0073d682.png'],
  dashboard: ['dashboard.png', 'd28ea91c589c710f.png'],
  // vectors (svg)
  heroGradient: ['hero-gradient.svg', 'ea5f8e2eb98f7141.svg'],
  portraitGlow: ['portrait-glow.svg', '93cbc3874496689d.svg'],
  galleryGlow: ['gallery-glow.svg', '4eb3a549737921fe.svg'],
  sparklesYellow: ['sparkles-yellow.svg', '626ceda23f87a9c7.svg'],
  sparklesWhite: ['sparkles-white.svg', 'aaa2dd11f4653fad.svg'],
  download: ['download.svg', '623d9575c097200d.svg'],
  downloadSm: ['download-sm.svg', '62dea9c4a4cebd6b.svg'],
  sparkle: ['sparkle.svg', '35c87d5e8237ab8f.svg'],
  iconWeb: ['icon-web.svg', 'b84904cd8894fc37.svg'],
  iconMobile: ['icon-mobile.svg', '268947b6387f9457.svg'],
  iconBrand: ['icon-brand.svg', '3400a776385400e9.svg'],
  decoA: ['deco-a.svg', '4503bb8ee90795f4.svg'],
  decoB: ['deco-b.svg', '21148290eac75f6a.svg'],
  arrow: ['arrow-down-right.svg', 'd1f8fb39efef5cf5.svg'],
  briefcase: ['briefcase.svg', '48570ed8cd3c728a.svg'],
  gradCap: ['graduation-cap.svg', 'c573b3c385fc1ec0.svg'],
  line: ['line.svg', 'cc43e8e6ce5bff46.svg'],
  send: ['send-arrow.svg', '469ab438461d7b43.svg'],
  skillFigma: ['skill-figma.svg', '86b2c6ae12c0b020.svg'],
  skillGlow: ['skill-glow.svg', '98e00d9592c7304b.svg'],
  skillCanva: ['skill-canva.svg', '6aac72145c96c72a.svg'],
  skillMiro: ['skill-miro.svg', '0d3613a2919d0e54.svg'],
  skillBalsamiq: ['skill-balsamiq.svg', 'a77a55ebc5eb1245.svg'],
  skillXd: ['skill-adobe-xd.svg', '4e04ad4779eb95da.svg'],
  skillResearch: ['skill-user-research.svg', '7a485004b891a139.svg'],
  skillWireframe: ['skill-wireframe.svg', 'f2a13d78f49656fc.svg'],
  skillResponsive: ['skill-responsive.svg', 'd7fc9f921d9e0499.svg'],
  skillPrototype: ['skill-prototyping.svg', '3c6b36f782019785.svg'],
  skillIA: ['skill-information-architecture.svg', 'cb98ba50e7069bd8.svg'],
};

// A.portrait -> "/assets/portrait.png"
export const A = Object.fromEntries(
  Object.entries(FILES).map(([key, [file]]) => [key, `/assets/${file}`]),
);
