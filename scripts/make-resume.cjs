const fs = require("fs");

const lines = [
  "LAXMI CHAUDHARY",
  "Graphic Designer & Full-Stack Developer",
  "Imadol, Lalitpur, Nepal  |  laxmichy0722@gmail.com",
  "",
  "PROFILE",
  "Multidisciplinary creative professional combining graphic design,",
  "UI/UX design, branding and full-stack development to build",
  "meaningful brands and digital products.",
  "",
  "SKILLS",
  "Figma, Photoshop, Illustrator, HTML, CSS, JavaScript, React,",
  "Next.js, Tailwind CSS, Node.js, Express, MongoDB, Git",
  "",
  "EXPERIENCE",
  "2026 - Present   Graphic Designer & Full-Stack Developer",
  "2025 - 2026      UI/UX & Web Designer",
  "2024 - 2025      Graphic Designer",
  "",
  "Replace this placeholder with your real CV / resume PDF.",
];

const content =
  "BT /F1 18 Tf 60 740 Td (LAXMI CHAUDHARY) Tj ET\n" +
  "BT /F1 11 Tf 60 720 Td (Graphic Designer & Full-Stack Developer) Tj ET\n" +
  "BT /F1 10 Tf 60 704 Td (Imadol, Lalitpur, Nepal  |  laxmichy0722@gmail.com) Tj ET\n" +
  lines
    .slice(4)
    .map((l, i) => `BT /F1 10 Tf 60 ${670 - i * 16} Td (${l.replace(/([()\\])/g, "\\$1")}) Tj ET`)
    .join("\n");

const objs = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objs.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xrefStart = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
offsets.forEach((o) => {
  pdf += String(o).padStart(10, "0") + " 00000 n \n";
});
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

fs.writeFileSync("public/resume.pdf", Buffer.from(pdf, "binary"));
console.log("public/resume.pdf written:", Buffer.byteLength(pdf), "bytes");