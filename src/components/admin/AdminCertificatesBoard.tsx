"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Database,
  Download,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  Search,
  X,
} from "lucide-react";
import { BRAND, getWhatsAppUrl, ROUTES } from "@/lib/constants";
import type {
  CertificateLifecycleStatus,
  CertificateStatusInfo,
  SanitaryCertificate,
} from "@/types/certificate";

export interface AdminCertificateItem {
  certificate: SanitaryCertificate;
  status: CertificateStatusInfo;
  validationUrl: string;
}

interface AdminCertificatesBoardProps {
  initialItems: AdminCertificateItem[];
  storageBackend: "supabase" | "local-json";
}

function addSixMonthsClient(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const targetMonthIndex = month - 1 + 6;
  const targetYear = year + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  return new Date(Date.UTC(targetYear, targetMonth, Math.min(day, lastDay)))
    .toISOString()
    .slice(0, 10);
}

function formatDateShort(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function buildClientRenewalWhatsApp(cert: SanitaryCertificate): string {
  const msg = [
    `Hola, le escribimos desde ${BRAND.napName}.`,
    `El certificado sanitario ${cert.code} de ${cert.clientName} (${cert.address}) tiene fecha de próximo lavado obligatorio el ${formatDateShort(cert.nextWashDate)}.`,
    `¿Desea que programemos la renovación semestral del tanque (${cert.tankType} · ${cert.tankCapacityM3} m³)?`,
  ].join("\n");
  return getWhatsAppUrl(msg);
}

const TANK_PRESETS = [
  "Tanque Subterráneo Membrana PVC",
  "Tanque Subterráneo Concreto Impermeabilizado",
  "Tanque Elevado Fibra de Vidrio",
  "Tanque Aéreo Polietileno",
  "Tanques Subterráneo + Elevado",
];

const FIELD_INPUT =
  "mt-1 w-full rounded-md border border-ig-mid/35 bg-white px-3 py-2 text-sm text-ig-abyss focus:border-ig-primary focus:outline-none";

export function AdminCertificatesBoard({
  initialItems,
  storageBackend,
}: AdminCertificatesBoardProps) {
  const router = useRouter();
  const [items, setItems] = useState<AdminCertificateItem[]>(initialItems);
  const [filter, setFilter] = useState<"todos" | CertificateLifecycleStatus>("todos");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [consecutive, setConsecutive] = useState("LM0054");
  const [clientName, setClientName] = useState("");
  const [nit, setNit] = useState("");
  const [address, setAddress] = useState("");
  const [tankType, setTankType] = useState(TANK_PRESETS[0]);
  const [tankCapacityM3, setTankCapacityM3] = useState("25.0");
  const [residualChlorineMgL, setResidualChlorineMgL] = useState("1.8");
  const [executionDate, setExecutionDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [supervisorName, setSupervisorName] = useState<string>(
    BRAND.technicalDirector
  );
  const [observations, setObservations] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<{
    action: "created" | "updated";
    item: AdminCertificateItem;
  } | null>(null);

  // Estado del editor de certificados existentes
  const editFormRef = useRef<HTMLFormElement>(null);
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [editClientName, setEditClientName] = useState("");
  const [editNit, setEditNit] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editCity, setEditCity] = useState("Bogotá D.C.");
  const [editTankType, setEditTankType] = useState("");
  const [editTankCapacityM3, setEditTankCapacityM3] = useState("");
  const [editResidualChlorineMgL, setEditResidualChlorineMgL] = useState("");
  const [editExecutionDate, setEditExecutionDate] = useState("");
  const [editSupervisorName, setEditSupervisorName] = useState("");
  const [editHealthActNumber, setEditHealthActNumber] = useState<string>(
    BRAND.healthAuthorityAct
  );
  const [editObservations, setEditObservations] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      total: items.length,
      vigente: items.filter((i) => i.status.status === "vigente").length,
      por_vencer: items.filter((i) => i.status.status === "por_vencer").length,
      vencido: items.filter((i) => i.status.status === "vencido").length,
    }),
    [items]
  );

  const commercialAlertItems = useMemo(
    () =>
      items.filter(
        (i) => i.status.status === "por_vencer" || i.status.status === "vencido"
      ),
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(({ certificate, status }) => {
      const matchesStatus = filter === "todos" || status.status === filter;
      const matchesQuery =
        !q ||
        certificate.code.toLowerCase().includes(q) ||
        certificate.clientName.toLowerCase().includes(q) ||
        certificate.nit.toLowerCase().includes(q) ||
        certificate.address.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [items, filter, query]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);

    try {
      const res = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consecutive,
          clientName,
          nit,
          address,
          tankType,
          tankCapacityM3: Number(tankCapacityM3),
          residualChlorineMgL: Number(residualChlorineMgL),
          executionDate,
          supervisorName,
          observations,
        }),
      });

      const data = (await res.json()) as AdminCertificateItem & {
        error?: string;
      };

      if (!res.ok) {
        setFormError(data.error ?? "No se pudo emitir el certificado.");
        setSubmitting(false);
        return;
      }

      const createdItem: AdminCertificateItem = {
        certificate: data.certificate,
        status: data.status,
        validationUrl: data.validationUrl,
      };

      setItems((prev) => [createdItem, ...prev]);
      setLastSaved({ action: "created", item: createdItem });
      setShowForm(false);

      const numMatch = consecutive.match(/^(.*?)(\d+)$/);
      if (numMatch) {
        const nextNum = String(Number(numMatch[2]) + 1).padStart(
          numMatch[2].length,
          "0"
        );
        setConsecutive(`${numMatch[1]}${nextNum}`);
      }
      setClientName("");
      setNit("");
      setAddress("");
      setObservations("");
    } catch {
      setFormError("Error de red al emitir el certificado.");
    } finally {
      setSubmitting(false);
    }
  }

  function startEditing(cert: SanitaryCertificate) {
    setShowForm(false);
    setEditError(null);
    setEditingCode(cert.code);
    setEditClientName(cert.clientName);
    setEditNit(cert.nit);
    setEditAddress(cert.address);
    setEditCity(cert.city || "Bogotá D.C.");
    setEditTankType(cert.tankType);
    setEditTankCapacityM3(String(cert.tankCapacityM3));
    setEditResidualChlorineMgL(String(cert.residualChlorineMgL));
    setEditExecutionDate(cert.executionDate);
    setEditSupervisorName(cert.supervisorName);
    setEditHealthActNumber(cert.healthActNumber || BRAND.healthAuthorityAct);
    setEditObservations(cert.observations ?? "");

    setTimeout(() => {
      editFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  async function handleSaveEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingCode) return;

    setSavingEdit(true);
    setEditError(null);

    try {
      const res = await fetch(
        `/api/certificates/${encodeURIComponent(editingCode)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientName: editClientName,
            nit: editNit,
            address: editAddress,
            city: editCity,
            tankType: editTankType,
            tankCapacityM3: Number(editTankCapacityM3),
            residualChlorineMgL: Number(editResidualChlorineMgL),
            executionDate: editExecutionDate,
            supervisorName: editSupervisorName,
            healthActNumber: editHealthActNumber,
            observations: editObservations,
          }),
        }
      );

      const data = (await res.json()) as AdminCertificateItem & {
        error?: string;
      };

      if (!res.ok) {
        setEditError(data.error ?? "No se pudieron guardar los cambios.");
        setSavingEdit(false);
        return;
      }

      const updatedItem: AdminCertificateItem = {
        certificate: data.certificate,
        status: data.status,
        validationUrl: data.validationUrl,
      };

      setItems((prev) =>
        prev.map((row) =>
          row.certificate.code === editingCode ? updatedItem : row
        )
      );
      setLastSaved({ action: "updated", item: updatedItem });
      setEditingCode(null);
    } catch {
      setEditError("Error de red al actualizar el certificado.");
    } finally {
      setSavingEdit(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-ig-mid/25 bg-white px-4 py-3 text-xs">
        <div className="flex items-center gap-2 text-ig-slate">
          <Database className="h-4 w-4 text-ig-primary" strokeWidth={1.75} aria-hidden="true" />
          <span>
            Persistencia activa:{" "}
            <strong className="font-semibold text-ig-abyss">
              {storageBackend === "supabase"
                ? "Supabase PostgreSQL"
                : "JSON local (data/certificates.json) — listo para Supabase"}
            </strong>
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-md border border-ig-mid/35 px-3 py-1.5 font-medium text-ig-abyss transition-colors hover:bg-ig-mist"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Cerrar sesión</span>
        </button>
      </div>

      {lastSaved && (
        <div
          role="status"
          className="flex flex-col gap-4 rounded-md border border-[#0F6B4A]/30 bg-[#ECF7F1] p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6B4A]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <p className="font-heading text-sm font-bold text-ig-abyss">
                {lastSaved.action === "updated"
                  ? "Certificado actualizado:"
                  : "Certificado emitido:"}{" "}
                <span className="tabular-data text-[#0F6B4A]">
                  {lastSaved.item.certificate.code}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-ig-slate">
                {lastSaved.item.certificate.clientName} · Próximo lavado obligatorio:{" "}
                <span className="tabular-data font-medium text-ig-abyss">
                  {formatDateShort(lastSaved.item.certificate.nextWashDate)}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={`/api/certificates/${encodeURIComponent(lastSaved.item.certificate.code)}/pdf`}
              download={`Certificado-${lastSaved.item.certificate.code}.pdf`}
              className="inline-flex items-center gap-1.5 rounded-md bg-ig-primary px-3.5 py-2 text-xs font-medium text-white hover:bg-ig-abyss"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>
                {lastSaved.action === "updated"
                  ? "Descargar PDF actualizado"
                  : "Descargar PDF con QR"}
              </span>
            </a>
            <Link
              href={ROUTES.validateCode(lastSaved.item.certificate.code)}
              className="inline-flex items-center gap-1.5 rounded-md border border-ig-mid/35 bg-white px-3.5 py-2 text-xs font-medium text-ig-abyss hover:bg-ig-mist"
            >
              <span>Abrir validación</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      )}

      {/* Resumen operativo con filetes de 1px */}
      <dl className="grid grid-cols-2 divide-x divide-y divide-ig-mid/25 overflow-hidden rounded-md border border-ig-mid/25 bg-white sm:grid-cols-4 sm:divide-y-0">
        <div className="p-5">
          <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ig-slate">
            Total emitidos
          </dt>
          <dd className="tabular-data mt-1.5 font-heading text-2xl font-bold text-ig-abyss">
            {counts.total}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#0F6B4A]">
            Vigentes
          </dt>
          <dd className="tabular-data mt-1.5 font-heading text-2xl font-bold text-[#0F6B4A]">
            {counts.vigente}
          </dd>
        </div>
        <div className="bg-[#FEF7E7]/70 p-5">
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6314]">
            <BellRing className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Alerta Mes 5</span>
          </dt>
          <dd className="tabular-data mt-1.5 font-heading text-2xl font-bold text-[#9A6314]">
            {counts.por_vencer}
          </dd>
        </div>
        <div className="p-5">
          <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#8F1D1D]">
            Vencidos (&gt; 6 m)
          </dt>
          <dd className="tabular-data mt-1.5 font-heading text-2xl font-bold text-[#8F1D1D]">
            {counts.vencido}
          </dd>
        </div>
      </dl>

      {commercialAlertItems.length > 0 && (
        <section
          aria-label="Alertas comerciales de renovación semestral"
          className="rounded-md border border-[#C68A2B]/40 bg-[#FEF7E7] p-5"
        >
          <div className="flex items-center gap-2">
            <BellRing
              className="h-4 w-4 text-[#9A6314]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <h2 className="font-heading text-sm font-bold text-ig-abyss">
              Gestión comercial de renovaciones ({commercialAlertItems.length}{" "}
              {commercialAlertItems.length === 1 ? "predio" : "predios"} en Mes 5
              o vencido)
            </h2>
          </div>

          <ul className="mt-3 divide-y divide-[#C68A2B]/25">
            {commercialAlertItems.map(({ certificate, status }) => (
              <li
                key={certificate.code}
                className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="text-xs">
                  <span className="tabular-data font-heading font-bold text-ig-abyss">
                    {certificate.code}
                  </span>{" "}
                  ·{" "}
                  <span className="font-medium text-ig-abyss">
                    {certificate.clientName}
                  </span>{" "}
                  <span className="text-ig-slate">
                    —{" "}
                    {status.isExpired
                      ? `Vencido el ${formatDateShort(certificate.nextWashDate)}`
                      : `Entra en Mes 5 (vence ${formatDateShort(certificate.nextWashDate)} · ${status.daysRemaining} días)`}
                  </span>
                </div>

                <a
                  href={buildClientRenewalWhatsApp(certificate)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ig-primary px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-ig-abyss"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Contactar renovación</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ig-slate"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar código, cliente, NIT o dirección"
              className="w-full rounded-md border border-ig-mid/35 bg-white py-2 pl-9 pr-3 text-sm text-ig-abyss placeholder:text-ig-slate/70 focus:border-ig-primary focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filtrar certificados por estado"
            className="inline-flex flex-wrap gap-1.5"
          >
            {(
              [
                ["todos", "Todos"],
                ["vigente", "Vigentes"],
                ["por_vencer", "Alerta Mes 5"],
                ["vencido", "Vencidos"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === value
                    ? "bg-ig-abyss text-white"
                    : "border border-ig-mid/30 bg-white text-ig-abyss hover:bg-ig-mist"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingCode(null);
            setShowForm((prev) => !prev);
          }}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-ig-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
        >
          <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>{showForm ? "Ocultar formulario" : "Emitir certificado"}</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-md border border-ig-mid/35 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-lg font-bold text-ig-abyss">
            Registrar servicio y emitir certificado con código SHA-256 + QR
          </h2>
          <p className="mt-1 text-xs text-ig-slate">
            El código único{" "}
            <code className="font-semibold text-ig-abyss">
              DA-[AÑO]-[CONSECUTIVO]-[HASH4]
            </code>{" "}
            y el vencimiento a 6 meses se calculan automáticamente al guardar.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="cert-consecutive" className="block text-xs font-medium text-ig-abyss">
                Consecutivo interno
              </label>
              <input
                id="cert-consecutive"
                type="text"
                required
                value={consecutive}
                onChange={(e) => setConsecutive(e.target.value.toUpperCase())}
                placeholder="Ej. LM0054"
                className={`tabular-data uppercase ${FIELD_INPUT}`}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cert-client" className="block text-xs font-medium text-ig-abyss">
                Cliente / Razón social
              </label>
              <input
                id="cert-client"
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ej. INVERSIONES LA OPERA SA - Hotel la Ópera"
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="cert-nit" className="block text-xs font-medium text-ig-abyss">
                NIT
              </label>
              <input
                id="cert-nit"
                type="text"
                required
                value={nit}
                onChange={(e) => setNit(e.target.value)}
                placeholder="Ej. 830.050.476-7"
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cert-address" className="block text-xs font-medium text-ig-abyss">
                Dirección del predio
              </label>
              <input
                id="cert-address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ej. CL 10 # 5-72 Bogotá D.C."
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="cert-tank-type" className="block text-xs font-medium text-ig-abyss">
                Tipo de tanque
              </label>
              <input
                id="cert-tank-type"
                list="tank-type-presets"
                type="text"
                required
                value={tankType}
                onChange={(e) => setTankType(e.target.value)}
                className={FIELD_INPUT}
              />
              <datalist id="tank-type-presets">
                {TANK_PRESETS.map((preset) => (
                  <option key={preset} value={preset} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="cert-capacity" className="block text-xs font-medium text-ig-abyss">
                Capacidad (m³)
              </label>
              <input
                id="cert-capacity"
                type="number"
                step="0.1"
                min="0.1"
                required
                value={tankCapacityM3}
                onChange={(e) => setTankCapacityM3(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div>
              <label htmlFor="cert-chlorine" className="block text-xs font-medium text-ig-abyss">
                Cloro residual medido (mg/L)
              </label>
              <input
                id="cert-chlorine"
                type="number"
                step="0.1"
                min="0"
                max="10"
                required
                value={residualChlorineMgL}
                onChange={(e) => setResidualChlorineMgL(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div>
              <label htmlFor="cert-date" className="block text-xs font-medium text-ig-abyss">
                Fecha de ejecución
              </label>
              <input
                id="cert-date"
                type="date"
                required
                value={executionDate}
                onChange={(e) => setExecutionDate(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
              <p className="tabular-data mt-1 text-xs text-ig-primary">
                Próximo lavado (6 meses):{" "}
                {formatDateShort(addSixMonthsClient(executionDate))}
              </p>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cert-supervisor" className="block text-xs font-medium text-ig-abyss">
                Supervisor técnico
              </label>
              <input
                id="cert-supervisor"
                type="text"
                required
                value={supervisorName}
                onChange={(e) => setSupervisorName(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="cert-observations" className="block text-xs font-medium text-ig-abyss">
                Observaciones técnicas (opcional)
              </label>
              <textarea
                id="cert-observations"
                rows={2}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Detalles del protocolo ejecutado, estado del tanque o recomendaciones..."
                className={FIELD_INPUT}
              />
            </div>
          </div>

          {formError && (
            <p
              role="alert"
              className="mt-4 rounded-sm border border-[#C73838]/30 bg-[#FDF2F2] px-4 py-2.5 text-xs font-medium text-[#8F1D1D]"
            >
              {formError}
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-md border border-ig-mid/35 px-4 py-2 text-sm font-medium text-ig-abyss hover:bg-ig-mist"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-ig-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-ig-abyss disabled:opacity-60"
            >
              {submitting ? "Generando certificado..." : "Emitir certificado"}
            </button>
          </div>
        </form>
      )}

      {/* Editor de certificado existente */}
      {editingCode && (
        <form
          ref={editFormRef}
          onSubmit={handleSaveEdit}
          className="rounded-md border border-ig-primary bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ig-mid/25 pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ig-primary">
                Edición de certificado emitido
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold text-ig-abyss">
                Editar{" "}
                <span className="tabular-data text-ig-primary">{editingCode}</span>
              </h2>
              <p className="mt-1 text-xs text-ig-slate">
                El código único y el enlace QR permanecen intactos; al guardar,
                la ficha pública y el PDF descargable reflejarán los cambios al
                instante.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEditingCode(null)}
              aria-label="Cerrar editor"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-ig-mid/35 text-ig-slate hover:bg-ig-mist hover:text-ig-abyss"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="edit-client" className="block text-xs font-medium text-ig-abyss">
                Cliente / Razón social
              </label>
              <input
                id="edit-client"
                type="text"
                required
                value={editClientName}
                onChange={(e) => setEditClientName(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="edit-nit" className="block text-xs font-medium text-ig-abyss">
                NIT
              </label>
              <input
                id="edit-nit"
                type="text"
                required
                value={editNit}
                onChange={(e) => setEditNit(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="edit-address" className="block text-xs font-medium text-ig-abyss">
                Dirección del predio
              </label>
              <input
                id="edit-address"
                type="text"
                required
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="edit-city" className="block text-xs font-medium text-ig-abyss">
                Ciudad / Cobertura
              </label>
              <input
                id="edit-city"
                type="text"
                required
                value={editCity}
                onChange={(e) => setEditCity(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="edit-tank-type" className="block text-xs font-medium text-ig-abyss">
                Tipo de tanque
              </label>
              <input
                id="edit-tank-type"
                list="tank-type-presets"
                type="text"
                required
                value={editTankType}
                onChange={(e) => setEditTankType(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="edit-capacity" className="block text-xs font-medium text-ig-abyss">
                Capacidad (m³)
              </label>
              <input
                id="edit-capacity"
                type="number"
                step="0.1"
                min="0.1"
                required
                value={editTankCapacityM3}
                onChange={(e) => setEditTankCapacityM3(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div>
              <label htmlFor="edit-chlorine" className="block text-xs font-medium text-ig-abyss">
                Cloro residual medido (mg/L)
              </label>
              <input
                id="edit-chlorine"
                type="number"
                step="0.1"
                min="0"
                max="10"
                required
                value={editResidualChlorineMgL}
                onChange={(e) => setEditResidualChlorineMgL(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div>
              <label htmlFor="edit-date" className="block text-xs font-medium text-ig-abyss">
                Fecha de ejecución
              </label>
              <input
                id="edit-date"
                type="date"
                required
                value={editExecutionDate}
                onChange={(e) => setEditExecutionDate(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
              <p className="tabular-data mt-1 text-xs text-ig-primary">
                Próximo lavado (6 meses):{" "}
                {formatDateShort(addSixMonthsClient(editExecutionDate))}
              </p>
            </div>

            <div>
              <label htmlFor="edit-supervisor" className="block text-xs font-medium text-ig-abyss">
                Supervisor técnico
              </label>
              <input
                id="edit-supervisor"
                type="text"
                required
                value={editSupervisorName}
                onChange={(e) => setEditSupervisorName(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>

            <div>
              <label htmlFor="edit-acta" className="block text-xs font-medium text-ig-abyss">
                Acta Concepto Sanitario
              </label>
              <input
                id="edit-acta"
                type="text"
                required
                value={editHealthActNumber}
                onChange={(e) => setEditHealthActNumber(e.target.value)}
                className={`tabular-data ${FIELD_INPUT}`}
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="edit-observations" className="block text-xs font-medium text-ig-abyss">
                Observaciones técnicas
              </label>
              <textarea
                id="edit-observations"
                rows={2}
                value={editObservations}
                onChange={(e) => setEditObservations(e.target.value)}
                className={FIELD_INPUT}
              />
            </div>
          </div>

          {editError && (
            <p
              role="alert"
              className="mt-4 rounded-sm border border-[#C73838]/30 bg-[#FDF2F2] px-4 py-2.5 text-xs font-medium text-[#8F1D1D]"
            >
              {editError}
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditingCode(null)}
              className="rounded-md border border-ig-mid/35 px-4 py-2 text-sm font-medium text-ig-abyss hover:bg-ig-mist"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={savingEdit}
              className="rounded-md bg-ig-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-ig-abyss disabled:opacity-60"
            >
              {savingEdit ? "Guardando cambios..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      )}

      {/* Tabla principal */}
      <div className="overflow-hidden rounded-md border border-ig-mid/25 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ig-mid/25 bg-ig-mist text-xs font-medium uppercase tracking-[0.08em] text-ig-slate">
                <th className="px-5 py-3.5">Código</th>
                <th className="px-5 py-3.5">Cliente y tanque</th>
                <th className="px-5 py-3.5">Cloro</th>
                <th className="px-5 py-3.5">Ejecución / Vence</th>
                <th className="px-5 py-3.5">Estado</th>
                <th className="px-5 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ig-mid/20">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-ig-slate">
                    No hay certificados que coincidan con los filtros actuales.
                  </td>
                </tr>
              ) : (
                filtered.map(({ certificate, status }) => {
                  const isMonthFive = status.status === "por_vencer";
                  const isExpired = status.status === "vencido";

                  return (
                    <tr
                      key={certificate.code}
                      className={`transition-colors ${
                        isMonthFive
                          ? "bg-[#FEF7E7]/55 hover:bg-[#FEF7E7]"
                          : isExpired
                            ? "bg-[#FDF2F2]/60 hover:bg-[#FDF2F2]"
                            : "hover:bg-ig-surface"
                      }`}
                    >
                      <td className="tabular-data whitespace-nowrap px-5 py-4 align-top">
                        <p className="font-heading text-xs font-bold text-ig-abyss">
                          {certificate.code}
                        </p>
                        <p className="mt-0.5 text-[0.6875rem] text-ig-slate">
                          {certificate.nit}
                        </p>
                      </td>

                      <td className="px-5 py-4 align-top">
                        <p className="font-medium text-ig-abyss">
                          {certificate.clientName}
                        </p>
                        <p className="mt-0.5 text-xs text-ig-slate">
                          {certificate.address}
                        </p>
                        <p className="tabular-data mt-0.5 text-xs text-ig-abyss/80">
                          {certificate.tankType} ·{" "}
                          {certificate.tankCapacityM3.toFixed(1)} m³
                        </p>
                      </td>

                      <td className="tabular-data whitespace-nowrap px-5 py-4 align-top text-xs font-semibold text-ig-primary">
                        {certificate.residualChlorineMgL.toFixed(1)} mg/L
                      </td>

                      <td className="tabular-data whitespace-nowrap px-5 py-4 align-top text-xs">
                        <p className="text-ig-slate">
                          {formatDateShort(certificate.executionDate)}
                        </p>
                        <p className="mt-0.5 font-semibold text-ig-abyss">
                          {formatDateShort(certificate.nextWashDate)}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 align-top">
                        {isExpired ? (
                          <span className="inline-flex items-center gap-1 rounded-sm bg-[#B42318] px-2.5 py-1 text-xs font-semibold text-white">
                            <AlertTriangle className="h-3 w-3" strokeWidth={2} />
                            Vencido
                          </span>
                        ) : isMonthFive ? (
                          <span className="inline-flex items-center gap-1 rounded-sm border border-[#C68A2B]/45 bg-[#FEF7E7] px-2.5 py-1 text-xs font-semibold text-[#9A6314]">
                            <BellRing className="h-3 w-3" strokeWidth={2} />
                            Mes 5 · {status.daysRemaining}d
                          </span>
                        ) : (
                          <span className="inline-flex rounded-sm bg-[#ECF7F1] px-2.5 py-1 text-xs font-semibold text-[#0F6B4A]">
                            Vigente
                          </span>
                        )}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right align-top">
                        <div className="inline-flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => startEditing(certificate)}
                            title="Editar datos del certificado"
                            className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                              editingCode === certificate.code
                                ? "border-ig-primary bg-ig-mist text-ig-primary"
                                : "border-ig-mid/35 bg-white text-ig-abyss hover:border-ig-abyss hover:bg-ig-mist"
                            }`}
                          >
                            <Pencil className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Editar</span>
                          </button>

                          <a
                            href={`/api/certificates/${encodeURIComponent(certificate.code)}/pdf`}
                            download={`Certificado-${certificate.code}.pdf`}
                            title="Descargar PDF con QR"
                            className="inline-flex items-center gap-1 rounded-sm border border-ig-mid/35 bg-white px-2.5 py-1.5 text-xs font-medium text-ig-abyss transition-colors hover:border-ig-primary hover:bg-ig-primary hover:text-white"
                          >
                            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>PDF</span>
                          </a>

                          <Link
                            href={ROUTES.validateCode(certificate.code)}
                            title="Abrir en el portal de validación"
                            className="inline-flex items-center gap-1 rounded-sm border border-ig-mid/35 bg-white px-2.5 py-1.5 text-xs font-medium text-ig-abyss transition-colors hover:bg-ig-mist"
                          >
                            <span>Validar</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </Link>

                          {(isMonthFive || isExpired) && (
                            <a
                              href={buildClientRenewalWhatsApp(certificate)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Enviar recordatorio de renovación por WhatsApp"
                              className="inline-flex items-center gap-1 rounded-sm bg-ig-primary px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-ig-abyss"
                            >
                              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>Renovar</span>
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
