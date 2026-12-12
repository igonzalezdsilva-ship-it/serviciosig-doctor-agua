import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  evaluateCertificateStatus,
  getCertificateValidationUrl,
} from "@/lib/certificates";
import {
  createCertificate,
  getStorageBackend,
  listCertificates,
} from "@/lib/db/certificates-repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  const records = await listCertificates();
  const items = records.map((certificate) => ({
    certificate,
    status: evaluateCertificateStatus(
      certificate.executionDate,
      certificate.nextWashDate
    ),
    validationUrl: getCertificateValidationUrl(certificate.code),
  }));

  return NextResponse.json({
    storage: getStorageBackend(),
    items,
  });
}

export async function POST(request: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Cuerpo JSON inválido." },
      { status: 400 }
    );
  }

  const consecutive = String(body.consecutive ?? "").trim();
  const clientName = String(body.clientName ?? "").trim();
  const nit = String(body.nit ?? "").trim();
  const address = String(body.address ?? "").trim();
  const tankType = String(body.tankType ?? "").trim();
  const executionDate = String(body.executionDate ?? "").trim();
  const tankCapacityM3 = Number(body.tankCapacityM3);
  const residualChlorineMgL = Number(body.residualChlorineMgL);

  if (
    !consecutive ||
    !clientName ||
    !nit ||
    !address ||
    !tankType ||
    !/^\d{4}-\d{2}-\d{2}$/.test(executionDate)
  ) {
    return NextResponse.json(
      {
        error:
          "Completa todos los campos obligatorios (consecutivo, cliente, NIT, dirección, tipo de tanque y fecha YYYY-MM-DD).",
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
    const certificate = await createCertificate({
      consecutive,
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
      supervisorName:
        typeof body.supervisorName === "string" && body.supervisorName.trim()
          ? body.supervisorName
          : undefined,
      observations:
        typeof body.observations === "string" ? body.observations : undefined,
    });

    return NextResponse.json(
      {
        certificate,
        status: evaluateCertificateStatus(
          certificate.executionDate,
          certificate.nextWashDate
        ),
        validationUrl: getCertificateValidationUrl(certificate.code),
        pdfDownloadPath: `/api/certificates/${encodeURIComponent(certificate.code)}/pdf`,
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "No fue posible guardar el certificado.";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
