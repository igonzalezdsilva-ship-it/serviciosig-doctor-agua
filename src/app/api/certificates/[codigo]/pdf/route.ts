import { NextRequest, NextResponse } from "next/server";
import { getCertificateByCode } from "@/lib/db/certificates-repo";
import { generateCertificatePdfBuffer } from "@/lib/pdf/generate-certificate-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ codigo: string }> }
) {
  const { codigo } = await context.params;
  const certificate = await getCertificateByCode(codigo);

  if (!certificate) {
    return NextResponse.json(
      { error: "Certificado sanitario no encontrado." },
      { status: 404 }
    );
  }

  const { buffer, qrUrl } = await generateCertificatePdfBuffer(certificate);
  const inline = request.nextUrl.searchParams.get("inline") === "1";
  const filename = `Certificado-${certificate.code}.pdf`;

  return new NextResponse(Buffer.from(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Certificate-Code": certificate.code,
      "X-Certificate-QR-URL": qrUrl,
    },
  });
}
