export type CertificateLifecycleStatus = "vigente" | "por_vencer" | "vencido";

export interface SanitaryCertificate {
  id: string;
  code: string; // Formato: DA-[AÑO]-[CONSECUTIVO]-[HASH4]
  consecutive: string; // Ej: LM0053
  clientName: string;
  nit: string;
  address: string;
  city: string;
  serviceType: string;
  tankType: string;
  tankCapacityM3: number;
  residualChlorineMgL: number;
  executionDate: string; // YYYY-MM-DD
  nextWashDate: string; // YYYY-MM-DD (+6 meses)
  supervisorName: string;
  healthActNumber: string; // Ej: SQ07C-006270
  observations?: string;
  pdfUrl?: string | null;
  hashVerification: string; // [HASH4]
  createdAt: string;
}

export interface CreateCertificateInput {
  consecutive: string;
  clientName: string;
  nit: string;
  address: string;
  city?: string;
  serviceType?: string;
  tankType: string;
  tankCapacityM3: number;
  residualChlorineMgL: number;
  executionDate: string;
  supervisorName?: string;
  healthActNumber?: string;
  observations?: string;
}

export interface UpdateCertificateInput {
  clientName: string;
  nit: string;
  address: string;
  city?: string;
  serviceType?: string;
  tankType: string;
  tankCapacityM3: number;
  residualChlorineMgL: number;
  executionDate: string;
  supervisorName: string;
  healthActNumber?: string;
  observations?: string;
}

export interface CertificateStatusInfo {
  status: CertificateLifecycleStatus;
  daysRemaining: number;
  monthsElapsed: number;
  isExpired: boolean;
  isMonthFiveAlert: boolean;
  needsRenewalCta: boolean;
  publicBadgeLabel: string;
  statusDescription: string;
}
