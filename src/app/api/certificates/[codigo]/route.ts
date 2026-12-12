import { NextResponse } from "next/server";
import {
  evaluateCertificateStatus,
  getCertificateValidationUrl,
} from "@/lib/certificates";
import { getCertificateByCode } from "@/lib/db/certificates-repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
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

  return NextResponse.json({
    certificate,
    status: evaluateCertificateStatus(
      certificate.executionDate,
      certificate.nextWashDate
    ),
    validationUrl: getCertificateValidationUrl(certificate.code),
    pdfDownloadPath: `/api/certificates/${encodeURIComponent(certificate.code)}/pdf`,
  });
}
