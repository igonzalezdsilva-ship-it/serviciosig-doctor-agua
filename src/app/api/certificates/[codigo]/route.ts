import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  evaluateCertificateStatus,
  getCertificateValidationUrl,
} from "@/lib/certificates";
import {
  getCertificateByCode,
  updateCertificateByCode,
} from "@/lib/db/certificates-repo";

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

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ codigo: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  const { codigo } = await context.params;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Cuerpo JSON inválido." },
      { status: 400 }
    );
  }

  const clientName = String(body.clientName ?? "").trim();
  const nit = String(body.nit ?? "").trim();
  const address = String(body.address ?? "").trim();
  const tankType = String(body.tankType ?? "").trim();
  const executionDate = String(body.executionDate ?? "").trim();
  const supervisorName = String(body.supervisorName ?? "").trim();
  const tankCapacityM3 = Number(body.tankCapacityM3);
  const residualChlorineMgL = Number(body.residualChlorineMgL);

  if (
    !clientName ||
    !nit ||
    !address ||
    !tankType ||
    !supervisorName ||
    !/^\d{4}-\d{2}-\d{2}$/.test(executionDate)
  ) {
    return NextResponse.json(
      {
        error:
          "Completa todos los campos obligatorios (cliente, NIT, dirección, tipo de tanque, supervisor y fecha YYYY-MM-DD).",
      },
      { status: 400 }
    );
  }

  if (!Number.isFinite(tankCapacityM3) || tankCapacityM3 <= 0) {
    return NextResponse.json(
      { error: "La capacidad del tanque en m³ debe ser mayor a 0." },
      { status: 400 }
    );
  }

  if (!Number.isFinite(residualChlorineMgL) || residualChlorineMgL < 0) {
    return NextResponse.json(
      { error: "El cloro residual medido (mg/L) debe ser un valor numérico válido." },
      { status: 400 }
    );
  }

  try {
    const updated = await updateCertificateByCode(codigo, {
      clientName,
      nit,
      address,
      city: typeof body.city === "string" && body.city.trim() ? body.city : "Bogotá D.C.",
      serviceType:
        typeof body.serviceType === "string" && body.serviceType.trim()
          ? body.serviceType
          : undefined,
      tankType,
      tankCapacityM3,
      residualChlorineMgL,
      executionDate,
      supervisorName,
      healthActNumber:
        typeof body.healthActNumber === "string" && body.healthActNumber.trim()
          ? body.healthActNumber
          : undefined,
      observations:
        typeof body.observations === "string" ? body.observations : undefined,
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Certificado no encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      certificate: updated,
      status: evaluateCertificateStatus(
        updated.executionDate,
        updated.nextWashDate
      ),
      validationUrl: getCertificateValidationUrl(updated.code),
      pdfDownloadPath: `/api/certificates/${encodeURIComponent(updated.code)}/pdf`,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "No fue posible actualizar el certificado.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
