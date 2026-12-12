import type { Metadata } from "next";
import {
  AdminCertificatesBoard,
  type AdminCertificateItem,
} from "@/components/admin/AdminCertificatesBoard";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import {
  isAdminAuthenticated,
  isUsingDefaultDevPassword,
} from "@/lib/admin-auth";
import {
  evaluateCertificateStatus,
  getCertificateValidationUrl,
} from "@/lib/certificates";
import { BRAND } from "@/lib/constants";
import {
  getStorageBackend,
  listCertificates,
} from "@/lib/db/certificates-repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel de Certificados",
  description: `Administración privada de emisión de certificados sanitarios con QR y control de vencimientos a 6 meses de ${BRAND.napName}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminCertificadosPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return (
      <div className="bg-ig-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AdminLoginForm
            usingDefaultDevPassword={isUsingDefaultDevPassword()}
          />
        </div>
      </div>
    );
  }

  const records = await listCertificates();
  const items: AdminCertificateItem[] = records.map((certificate) => ({
    certificate,
    status: evaluateCertificateStatus(
      certificate.executionDate,
      certificate.nextWashDate
    ),
    validationUrl: getCertificateValidationUrl(certificate.code),
  }));

  return (
    <div className="bg-ig-surface py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
            Administración interna · {BRAND.legalName}
          </p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-ig-abyss">
            Gestión de certificados sanitarios
          </h1>
          <p className="max-w-[70ch] text-sm leading-relaxed text-ig-slate">
            Emisión con código criptográfico SHA-256, descarga de PDF oficial con
            QR corporativo y alertas comerciales de vencimiento en el mes 5.
          </p>
        </div>

        <AdminCertificatesBoard
          initialItems={items}
          storageBackend={getStorageBackend()}
        />
      </div>
    </div>
  );
}
