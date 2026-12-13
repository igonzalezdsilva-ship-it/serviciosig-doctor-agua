import { promises as fs } from "fs";
import path from "path";
import {
  PDFArray,
  PDFDocument,
  PDFName,
  PDFString,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import QRCode from "qrcode";
import {
  formatLongSpanishDate,
  getCertificateValidationUrl,
} from "@/lib/certificates";
import { BRAND } from "@/lib/constants";
import type { SanitaryCertificate } from "@/types/certificate";

// Paleta oficial corporativa SERVICIOS IG
const COLOR_IG_PRIMARY = rgb(11 / 255, 132 / 255, 198 / 255); // #0B84C6
const COLOR_IG_ABYSS = rgb(8 / 255, 38 / 255, 58 / 255); // #08263A
const COLOR_IG_MID = rgb(71 / 255, 167 / 255, 216 / 255); // #47A7D8
const COLOR_IG_SKY = rgb(131 / 255, 195 / 255, 230 / 255); // #83C3E6
const COLOR_IG_MIST = rgb(235 / 255, 245 / 255, 250 / 255); // #EBF5FA
const COLOR_IG_SURFACE = rgb(248 / 255, 251 / 255, 253 / 255); // #F8FBFD
const COLOR_IG_SLATE = rgb(74 / 255, 96 / 255, 110 / 255); // #4A606E
const COLOR_BORDER = rgb(198 / 255, 224 / 255, 238 / 255);
const COLOR_WHITE = rgb(1, 1, 1);

const LOGO_PATH = path.join(
  process.cwd(),
  "public",
  "images",
  "brand",
  "logo-servicios-ig.png"
);

const SIGNATURE_PATH = path.join(
  process.cwd(),
  "src",
  "assets",
  "firma-ivan-gonzalez.png"
);

function toWinAnsiSafe(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E\xA0-\xFF\u2013\u2014\u2022]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wrapText(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const safe = toWinAnsiSafe(text);
  const words = safe.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function addExternalLinkAnnotation(
  pdfDoc: PDFDocument,
  page: PDFPage,
  url: string,
  rect: [number, number, number, number]
): void {
  const linkAnnot = pdfDoc.context.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: rect,
    Border: [0, 0, 0],
    A: {
      Type: "Action",
      S: "URI",
      URI: PDFString.of(url),
    },
  });
  const linkAnnotRef = pdfDoc.context.register(linkAnnot);
  const existingAnnots = page.node.lookupMaybe(PDFName.of("Annots"), PDFArray);
  if (existingAnnots) {
    existingAnnots.push(linkAnnotRef);
  } else {
    page.node.set(PDFName.of("Annots"), pdfDoc.context.obj([linkAnnotRef]));
  }
}

export async function generateCertificatePdfBuffer(
  certificate: SanitaryCertificate
): Promise<{ buffer: Uint8Array; qrUrl: string }> {
  const qrUrl = getCertificateValidationUrl(certificate.code);

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Certificado Sanitario ${certificate.code} - ${BRAND.napName}`);
  pdfDoc.setAuthor(BRAND.napName);
  pdfDoc.setSubject(
    `Certificado de Lavado y Desinfección de Tanque de Agua Potable · ${certificate.clientName}`
  );
  pdfDoc.setKeywords([
    certificate.code,
    certificate.nit,
    certificate.healthActNumber,
    qrUrl,
  ]);
  pdfDoc.setCreator(`${BRAND.legalName} — Sistema de Trazabilidad Sanitaria`);

  const page = pdfDoc.addPage([612, 792]); // Tamaño Carta (US Letter)
  const { width, height } = page.getSize();
  const marginX = 44;
  const contentWidth = width - marginX * 2;

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // 1. Encabezado corporativo limpio sobre blanco con logotipo PNG oficial de SERVICIOS IG
  const headerHeight = 108;
  page.drawRectangle({
    x: 0,
    y: height - headerHeight,
    width,
    height: headerHeight,
    color: COLOR_WHITE,
  });

  // Filetes arquitectónicos azul primario + azul profundo debajo del encabezado
  page.drawRectangle({
    x: 0,
    y: height - headerHeight - 3,
    width,
    height: 3,
    color: COLOR_IG_PRIMARY,
  });
  page.drawRectangle({
    x: 0,
    y: height - headerHeight - 5,
    width,
    height: 2,
    color: COLOR_IG_ABYSS,
  });

  // Incrustar logotipo PNG real de SERVICIOS IG en colores originales
  let logoRightEdge = marginX;
  try {
    const logoBytes = await fs.readFile(LOGO_PATH);
    const logoImage = await pdfDoc.embedPng(logoBytes);
    const targetHeight = 62;
    const scale = targetHeight / logoImage.height;
    const targetWidth = logoImage.width * scale;

    page.drawImage(logoImage, {
      x: marginX,
      y: height - 86,
      width: targetWidth,
      height: targetHeight,
    });
    logoRightEdge = marginX + targetWidth + 14;
  } catch {
    logoRightEdge = marginX;
  }

  // Separador vertical fino de 1px + identificador DOCTOR AGUA / SERVICIOS IG SAS
  if (logoRightEdge > marginX) {
    page.drawLine({
      start: { x: logoRightEdge, y: height - 82 },
      end: { x: logoRightEdge, y: height - 30 },
      color: COLOR_IG_MID,
      thickness: 0.9,
    });
    logoRightEdge += 14;
  }

  page.drawText(toWinAnsiSafe("DOCTOR AGUA"), {
    x: logoRightEdge,
    y: height - 46,
    size: 13.5,
    font: fontBold,
    color: COLOR_IG_ABYSS,
  });
  page.drawText(toWinAnsiSafe("SERVICIOS IG SAS · INGENIERÍA SANITARIA"), {
    x: logoRightEdge,
    y: height - 61,
    size: 8,
    font: fontBold,
    color: COLOR_IG_PRIMARY,
  });
  page.drawText(
    toWinAnsiSafe("Bogotá D.C. · Tel: 317 538 7333 · serviciosig.co"),
    {
      x: logoRightEdge,
      y: height - 76,
      size: 7.8,
      font: fontRegular,
      color: COLOR_IG_SLATE,
    }
  );

  // Caja derecha de Concepto Sanitario Favorable en Azul Profundo (#08263A) con hipervínculo PDF
  const actBoxW = 202;
  const actBoxH = 70;
  const actBoxX = width - marginX - actBoxW;
  const actBoxY = height - 90;
  page.drawRectangle({
    x: actBoxX,
    y: actBoxY,
    width: actBoxW,
    height: actBoxH,
    color: COLOR_IG_ABYSS,
    borderColor: COLOR_IG_PRIMARY,
    borderWidth: 1,
  });
  page.drawText(toWinAnsiSafe("CONCEPTO SANITARIO FAVORABLE"), {
    x: actBoxX + 10,
    y: actBoxY + 54,
    size: 7.2,
    font: fontBold,
    color: COLOR_IG_SKY,
  });
  page.drawText(toWinAnsiSafe("Secretaría Distrital de Salud de Bogotá"), {
    x: actBoxX + 10,
    y: actBoxY + 41,
    size: 8,
    font: fontRegular,
    color: COLOR_WHITE,
  });
  page.drawText(toWinAnsiSafe(`Acta No. ${certificate.healthActNumber}`), {
    x: actBoxX + 10,
    y: actBoxY + 26,
    size: 10,
    font: fontBold,
    color: COLOR_WHITE,
  });

  const headerActLinkLabel = toWinAnsiSafe("Descargar Concepto Sanitario (PDF)");
  const headerActLinkSize = 7.4;
  const headerActLinkW = fontBold.widthOfTextAtSize(
    headerActLinkLabel,
    headerActLinkSize
  );
  page.drawText(headerActLinkLabel, {
    x: actBoxX + 10,
    y: actBoxY + 10,
    size: headerActLinkSize,
    font: fontBold,
    color: COLOR_IG_SKY,
  });
  page.drawLine({
    start: { x: actBoxX + 10, y: actBoxY + 8 },
    end: { x: actBoxX + 10 + headerActLinkW, y: actBoxY + 8 },
    color: COLOR_IG_SKY,
    thickness: 0.6,
  });
  addExternalLinkAnnotation(pdfDoc, page, BRAND.healthAuthorityPdfUrl, [
    actBoxX,
    actBoxY,
    actBoxX + actBoxW,
    actBoxY + actBoxH,
  ]);

  // 2. Banda de título oficial y código único sobre superficie ig-mist
  let cursorY = height - headerHeight - 26;
  const titleBoxH = 74;
  page.drawRectangle({
    x: marginX,
    y: cursorY - titleBoxH,
    width: contentWidth,
    height: titleBoxH,
    color: COLOR_IG_MIST,
    borderColor: COLOR_BORDER,
    borderWidth: 0.8,
  });

  page.drawText(toWinAnsiSafe("CERTIFICADO SANITARIO OFICIAL"), {
    x: marginX + 16,
    y: cursorY - 24,
    size: 14,
    font: fontBold,
    color: COLOR_IG_ABYSS,
  });
  page.drawText(toWinAnsiSafe(certificate.serviceType), {
    x: marginX + 16,
    y: cursorY - 41,
    size: 10,
    font: fontBold,
    color: COLOR_IG_PRIMARY,
  });
  page.drawText(
    toWinAnsiSafe("Cumplimiento Decreto 1575 de 2007 y Resolución 2190 de 1991"),
    {
      x: marginX + 16,
      y: cursorY - 58,
      size: 8.5,
      font: fontRegular,
      color: COLOR_IG_SLATE,
    }
  );

  // Recuadro de código único a la derecha
  const codeBoxW = 180;
  const codeBoxH = 52;
  const codeBoxX = marginX + contentWidth - codeBoxW - 12;
  const codeBoxY = cursorY - titleBoxH + 11;
  page.drawRectangle({
    x: codeBoxX,
    y: codeBoxY,
    width: codeBoxW,
    height: codeBoxH,
    color: COLOR_WHITE,
    borderColor: COLOR_IG_PRIMARY,
    borderWidth: 1,
  });
  page.drawText(toWinAnsiSafe("CÓDIGO DE VERIFICACIÓN"), {
    x: codeBoxX + 10,
    y: codeBoxY + 37,
    size: 7,
    font: fontBold,
    color: COLOR_IG_PRIMARY,
  });
  page.drawText(toWinAnsiSafe(certificate.code), {
    x: codeBoxX + 10,
    y: codeBoxY + 20,
    size: 11.5,
    font: fontBold,
    color: COLOR_IG_ABYSS,
  });
  page.drawText(toWinAnsiSafe(`Consecutivo: ${certificate.consecutive}`), {
    x: codeBoxX + 10,
    y: codeBoxY + 7,
    size: 7.5,
    font: fontRegular,
    color: COLOR_IG_SLATE,
  });

  // 3. Sección 01: Identificación del cliente y predio
  cursorY = cursorY - titleBoxH - 24;
  page.drawText(toWinAnsiSafe("01 / IDENTIFICACIÓN DEL CLIENTE Y PREDIO"), {
    x: marginX,
    y: cursorY,
    size: 9,
    font: fontBold,
    color: COLOR_IG_PRIMARY,
  });
  page.drawLine({
    start: { x: marginX, y: cursorY - 5 },
    end: { x: marginX + contentWidth, y: cursorY - 5 },
    color: COLOR_IG_ABYSS,
    thickness: 0.9,
  });

  cursorY -= 22;
  const drawFieldRow = (
    labelLeft: string,
    valueLeft: string,
    labelRight: string,
    valueRight: string,
    yPos: number,
    highlightRight?: typeof COLOR_IG_PRIMARY
  ) => {
    const colSplit = marginX + contentWidth * 0.56;
    page.drawText(toWinAnsiSafe(labelLeft), {
      x: marginX,
      y: yPos,
      size: 7.5,
      font: fontBold,
      color: COLOR_IG_SLATE,
    });
    const leftLines = wrapText(valueLeft, fontBold, 10, contentWidth * 0.52);
    leftLines.slice(0, 2).forEach((line, idx) => {
      page.drawText(line, {
        x: marginX,
        y: yPos - 14 - idx * 12,
        size: 10,
        font: fontBold,
        color: COLOR_IG_ABYSS,
      });
    });

    page.drawText(toWinAnsiSafe(labelRight), {
      x: colSplit,
      y: yPos,
      size: 7.5,
      font: fontBold,
      color: COLOR_IG_SLATE,
    });
    const rightLines = wrapText(valueRight, fontBold, 10, contentWidth * 0.42);
    rightLines.slice(0, 2).forEach((line, idx) => {
      page.drawText(line, {
        x: colSplit,
        y: yPos - 14 - idx * 12,
        size: 10,
        font: fontBold,
        color: highlightRight ?? COLOR_IG_ABYSS,
      });
    });

    page.drawLine({
      start: { x: marginX, y: yPos - 32 },
      end: { x: marginX + contentWidth, y: yPos - 32 },
      color: COLOR_BORDER,
      thickness: 0.6,
    });
  };

  drawFieldRow(
    "CLIENTE / RAZÓN SOCIAL",
    certificate.clientName,
    "NIT / IDENTIFICACIÓN",
    certificate.nit,
    cursorY
  );
  cursorY -= 44;
  drawFieldRow(
    "DIRECCIÓN DEL PREDIO",
    certificate.address,
    "CIUDAD / COBERTURA",
    certificate.city,
    cursorY
  );

  // 4. Sección 02: Datos técnicos del tanque y parámetros sanitarios
  cursorY -= 50;
  page.drawText(
    toWinAnsiSafe("02 / ESPECIFICACIONES TÉCNICAS Y PARÁMETROS MEDIDOS"),
    {
      x: marginX,
      y: cursorY,
      size: 9,
      font: fontBold,
      color: COLOR_IG_PRIMARY,
    }
  );
  page.drawLine({
    start: { x: marginX, y: cursorY - 5 },
    end: { x: marginX + contentWidth, y: cursorY - 5 },
    color: COLOR_IG_ABYSS,
    thickness: 0.9,
  });

  cursorY -= 22;
  drawFieldRow(
    "TIPO DE TANQUE",
    certificate.tankType,
    "CAPACIDAD VOLUMÉTRICA",
    `${certificate.tankCapacityM3.toFixed(1)} m³`,
    cursorY
  );
  cursorY -= 44;
  drawFieldRow(
    "DESINFECCIÓN Y CLORO RESIDUAL MEDIDO",
    `Hipoclorito de sodio · Cloro residual: ${certificate.residualChlorineMgL.toFixed(1)} mg/L`,
    "CONCEPTO SANITARIO DE RESPALDO",
    `Acta ${certificate.healthActNumber}`,
    cursorY,
    COLOR_IG_PRIMARY
  );

  // Hipervínculo clicable directo al PDF del Concepto Sanitario Favorable
  const healthColX = marginX + contentWidth * 0.56;
  const healthActText = toWinAnsiSafe(`Acta ${certificate.healthActNumber}`);
  const healthActW = fontBold.widthOfTextAtSize(healthActText, 10);
  const healthLinkText = toWinAnsiSafe("Descargar Concepto Sanitario (PDF)");
  const healthLinkSize = 7.6;
  const healthLinkW = fontBold.widthOfTextAtSize(healthLinkText, healthLinkSize);
  page.drawText(healthLinkText, {
    x: healthColX,
    y: cursorY - 26,
    size: healthLinkSize,
    font: fontBold,
    color: COLOR_IG_PRIMARY,
  });
  page.drawLine({
    start: { x: healthColX, y: cursorY - 28 },
    end: { x: healthColX + healthLinkW, y: cursorY - 28 },
    color: COLOR_IG_PRIMARY,
    thickness: 0.6,
  });
  addExternalLinkAnnotation(pdfDoc, page, BRAND.healthAuthorityPdfUrl, [
    healthColX - 2,
    cursorY - 30,
    healthColX + Math.max(healthActW, healthLinkW) + 4,
    cursorY - 4,
  ]);
  cursorY -= 44;
  drawFieldRow(
    "FECHA DE EJECUCIÓN DEL SERVICIO",
    formatLongSpanishDate(certificate.executionDate),
    "PRÓXIMO LAVADO OBLIGATORIO (6 MESES)",
    formatLongSpanishDate(certificate.nextWashDate),
    cursorY,
    COLOR_IG_PRIMARY
  );

  // 5. Observaciones y protocolo aplicado
  cursorY -= 46;
  const obsText =
    certificate.observations ||
    "Se ejecutó lavado mecánico integral de paredes, piso y accesorios, desinfección controlada con hipoclorito de sodio y medición final de cloro residual conforme a la normativa sanitaria vigente.";
  const obsLines = wrapText(obsText, fontRegular, 8.8, contentWidth - 24).slice(0, 4);
  const obsBoxH = 26 + obsLines.length * 12;

  page.drawRectangle({
    x: marginX,
    y: cursorY - obsBoxH,
    width: contentWidth,
    height: obsBoxH,
    color: COLOR_IG_SURFACE,
    borderColor: COLOR_BORDER,
    borderWidth: 0.7,
  });
  page.drawText(toWinAnsiSafe("PROTOCOLO EJECUTADO Y OBSERVACIONES TÉCNICAS"), {
    x: marginX + 12,
    y: cursorY - 14,
    size: 7.5,
    font: fontBold,
    color: COLOR_IG_PRIMARY,
  });
  obsLines.forEach((line, idx) => {
    page.drawText(line, {
      x: marginX + 12,
      y: cursorY - 28 - idx * 12,
      size: 8.8,
      font: fontRegular,
      color: COLOR_IG_ABYSS,
    });
  });

  // 6. Zona de firma técnica + Código QR incrustado
  const qrPngBuffer = await QRCode.toBuffer(qrUrl, {
    type: "png",
    width: 320,
    margin: 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#08263A",
      light: "#FFFFFF",
    },
  });
  const qrImage = await pdfDoc.embedPng(qrPngBuffer);

  const bottomZoneTop = 212;
  const qrSize = 104;
  const qrBoxW = 218;
  const qrBoxH = 148;
  const qrBoxX = marginX + contentWidth - qrBoxW;
  const qrBoxY = bottomZoneTop - qrBoxH;

  // Bloque de firma real manuscrita a la izquierda
  const sigX = marginX;
  const sigLineY = bottomZoneTop - 84;

  page.drawLine({
    start: { x: sigX, y: sigLineY },
    end: { x: sigX + 250, y: sigLineY },
    color: COLOR_IG_ABYSS,
    thickness: 0.9,
  });

  try {
    const signatureBytes = await fs.readFile(SIGNATURE_PATH);
    const signatureImage = await pdfDoc.embedPng(signatureBytes);
    const maxSigWidth = 188;
    const maxSigHeight = 72;
    const scale = Math.min(
      maxSigWidth / signatureImage.width,
      maxSigHeight / signatureImage.height
    );
    const drawWidth = signatureImage.width * scale;
    const drawHeight = signatureImage.height * scale;

    page.drawImage(signatureImage, {
      x: sigX + 6,
      y: sigLineY + 4,
      width: drawWidth,
      height: drawHeight,
    });
  } catch {
    // Si no estuviera disponible el archivo, la línea de firma permanece limpia.
  }
  page.drawText(toWinAnsiSafe(certificate.supervisorName), {
    x: sigX,
    y: sigLineY - 16,
    size: 10.5,
    font: fontBold,
    color: COLOR_IG_ABYSS,
  });
  page.drawText(toWinAnsiSafe("Supervisor Técnico · SERVICIOS IG SAS (Doctor Agua)"), {
    x: sigX,
    y: sigLineY - 30,
    size: 8.5,
    font: fontRegular,
    color: COLOR_IG_SLATE,
  });
  page.drawText(
    toWinAnsiSafe("Personal certificado en trabajo seguro en alturas y espacios confinados"),
    {
      x: sigX,
      y: sigLineY - 44,
      size: 7.5,
      font: fontRegular,
      color: COLOR_IG_PRIMARY,
    }
  );

  // Recuadro derecho de QR oficial con borde azul corporativo
  page.drawRectangle({
    x: qrBoxX,
    y: qrBoxY,
    width: qrBoxW,
    height: qrBoxH,
    color: COLOR_WHITE,
    borderColor: COLOR_IG_PRIMARY,
    borderWidth: 1,
  });

  page.drawImage(qrImage, {
    x: qrBoxX + (qrBoxW - qrSize) / 2,
    y: qrBoxY + 36,
    width: qrSize,
    height: qrSize,
  });

  const qrTitle = toWinAnsiSafe("VALIDACIÓN DIGITAL (ESCANEE EL QR)");
  const qrTitleW = fontBold.widthOfTextAtSize(qrTitle, 7);
  page.drawText(qrTitle, {
    x: qrBoxX + (qrBoxW - qrTitleW) / 2,
    y: qrBoxY + 23,
    size: 7,
    font: fontBold,
    color: COLOR_IG_ABYSS,
  });

  const urlText = toWinAnsiSafe(qrUrl);
  const urlFontSize = urlText.length > 44 ? 6.4 : 7;
  const urlWidth = fontRegular.widthOfTextAtSize(urlText, urlFontSize);
  const urlX = qrBoxX + Math.max(8, (qrBoxW - urlWidth) / 2);
  page.drawText(urlText, {
    x: urlX,
    y: qrBoxY + 11,
    size: urlFontSize,
    font: fontRegular,
    color: COLOR_IG_PRIMARY,
  });
  page.drawLine({
    start: { x: urlX, y: qrBoxY + 9 },
    end: { x: urlX + Math.min(urlWidth, qrBoxW - 16), y: qrBoxY + 9 },
    color: COLOR_IG_PRIMARY,
    thickness: 0.5,
  });
  addExternalLinkAnnotation(pdfDoc, page, qrUrl, [
    qrBoxX,
    qrBoxY,
    qrBoxX + qrBoxW,
    qrBoxY + qrBoxH,
  ]);

  // 7. Pie de página institucional con NAP y hash de integridad
  page.drawLine({
    start: { x: marginX, y: 44 },
    end: { x: marginX + contentWidth, y: 44 },
    color: COLOR_BORDER,
    thickness: 0.7,
  });
  page.drawText(
    toWinAnsiSafe(
      `${BRAND.napSummary} · Hash SHA-256: ${certificate.hashVerification} · Vigencia: 6 meses`
    ),
    {
      x: marginX,
      y: 28,
      size: 7.4,
      font: fontRegular,
      color: COLOR_IG_SLATE,
    }
  );

  const pdfBytes = await pdfDoc.save();
  return { buffer: pdfBytes, qrUrl };
}
