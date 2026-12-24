"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { trackQuoteSubmit, trackWhatsAppClick } from "@/lib/analytics";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";

const BUILDING_TYPES = [
  "Propiedad horizontal (edificio o conjunto)",
  "Institución educativa",
  "Clínica u hospital",
  "Hotel",
  "Industria o comercio",
] as const;

const TANK_LOCATIONS = [
  { value: "aereo", label: "Aéreo / elevado" },
  { value: "subterraneo", label: "Subterráneo" },
  { value: "ambos", label: "Ambos" },
] as const;

type TankLocation = (typeof TANK_LOCATIONS)[number]["value"];

const STEP_LABEL =
  "flex items-center gap-2.5 font-heading text-sm font-semibold text-ig-abyss";
const STEP_NUMBER =
  "tabular-data text-xs font-semibold tracking-[0.14em] text-ig-primary";
const INPUT =
  "tabular-data mt-2.5 w-full rounded-md border border-ig-mid/35 bg-white px-3.5 py-3 text-sm text-ig-abyss placeholder:text-ig-slate/70 transition-colors focus:border-ig-primary focus:outline-none";

export interface QuickQuoteFormProps {
  defaultNeedsPumps?: boolean;
}

export function QuickQuoteForm({
  defaultNeedsPumps = false,
}: QuickQuoteFormProps) {
  const [buildingType, setBuildingType] = useState<string>(BUILDING_TYPES[0]);
  const [tankCount, setTankCount] = useState("1");
  const [tankLocation, setTankLocation] = useState<TankLocation>("subterraneo");
  const [capacity, setCapacity] = useState("");
  const [needsPumps, setNeedsPumps] = useState(defaultNeedsPumps);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const locationLabel =
    TANK_LOCATIONS.find((option) => option.value === tankLocation)?.label ?? "";

  const message = useMemo(() => {
    const count = Number(tankCount) || 0;
    return [
      `Hola ${BRAND.technicalDirector}, solicito una cotización técnica a ${BRAND.napName}.`,
      "",
      `1. Tipo de edificación: ${buildingType}`,
      `2. Tanques: ${count} ${count === 1 ? "tanque" : "tanques"} · ${locationLabel}`,
      `3. Capacidad aproximada: ${capacity.trim() ? `${capacity.trim()} m³` : "por confirmar"}`,
      `4. Revisión preventiva de motobombas / cuarto de bombas: ${needsPumps ? "Sí" : "No"}`,
      "",
      "Quedo atento(a) a la visita técnica o a la propuesta. Gracias.",
    ].join("\n");
  }, [buildingType, tankCount, locationLabel, capacity, needsPumps]);

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      // Silencioso si el navegador restringe portapapeles
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const count = Number(tankCount);
    const m3 = Number(capacity.replace(",", "."));

    if (!Number.isFinite(count) || count < 1) {
      setError("Indica al menos 1 tanque para preparar la cotización.");
      return;
    }
    if (capacity.trim() && (!Number.isFinite(m3) || m3 <= 0)) {
      setError(
        "La capacidad debe ser un número mayor a 0 (en m³). Puedes dejarla vacía si no la conoces."
      );
      return;
    }

    setError(null);
    trackQuoteSubmit({
      buildingType,
      tankCount: count,
      tankLocation,
      capacityM3: capacity.trim() || undefined,
      needsPumps,
    });
    trackWhatsAppClick("cotizador", "submit_cotizador_whatsapp");
    void copySummary();
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid overflow-hidden rounded-md border border-ig-mid/30 bg-white lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-8 p-6 sm:p-10 lg:col-span-7"
      >
        <div>
          <label htmlFor="q-building" className={STEP_LABEL}>
            <span className={STEP_NUMBER}>01 /</span>
            <span>Tipo de edificación</span>
          </label>
          <select
            id="q-building"
            value={buildingType}
            onChange={(e) => setBuildingType(e.target.value)}
            className={INPUT}
          >
            {BUILDING_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className={STEP_LABEL}>
            <span className={STEP_NUMBER}>02 /</span>
            <span>Cantidad y tipo de tanques</span>
          </legend>
          <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
            <div className="sm:w-32">
              <label htmlFor="q-count" className="sr-only">
                Cantidad de tanques
              </label>
              <input
                id="q-count"
                type="number"
                inputMode="numeric"
                min={1}
                max={50}
                value={tankCount}
                onChange={(e) => setTankCount(e.target.value)}
                aria-invalid={Boolean(error) && Number(tankCount) < 1}
                className={`${INPUT} mt-0`}
              />
            </div>
            <div
              role="radiogroup"
              aria-label="Ubicación de los tanques"
              className="grid flex-1 grid-cols-3 gap-2"
            >
              {TANK_LOCATIONS.map((option) => {
                const selected = tankLocation === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setTankLocation(option.value)}
                    className={`rounded-md border px-2 py-3 text-xs font-medium transition-colors sm:text-sm ${
                      selected
                        ? "border-ig-abyss bg-ig-abyss text-white"
                        : "border-ig-mid/35 bg-white text-ig-abyss hover:bg-ig-mist"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </fieldset>

        <div>
          <label htmlFor="q-capacity" className={STEP_LABEL}>
            <span className={STEP_NUMBER}>03 /</span>
            <span>Capacidad aproximada (m³)</span>
          </label>
          <div className="relative">
            <input
              id="q-capacity"
              type="text"
              inputMode="decimal"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="Ej. 45.6"
              aria-describedby="q-capacity-hint"
              className={`${INPUT} pr-14`}
            />
            <span className="pointer-events-none absolute right-4 top-1/2 mt-[5px] -translate-y-1/2 text-sm text-ig-slate">
              m³
            </span>
          </div>
          <p id="q-capacity-hint" className="mt-2 text-xs text-ig-slate">
            Suma de todos los tanques. Si no la conoces, déjala vacía y la
            verificamos en la visita técnica.
          </p>
        </div>

        <div>
          <p className={STEP_LABEL}>
            <span className={STEP_NUMBER}>04 /</span>
            <span>Sistema de bombeo</span>
          </p>
          <label
            htmlFor="q-pumps"
            className={`mt-2.5 flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
              needsPumps
                ? "border-ig-primary bg-ig-mist"
                : "border-ig-mid/35 bg-ig-surface hover:bg-ig-mist/60"
            }`}
          >
            <input
              id="q-pumps"
              type="checkbox"
              checked={needsPumps}
              onChange={(e) => setNeedsPumps(e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ig-primary ${
                needsPumps
                  ? "border-ig-primary bg-ig-primary text-white"
                  : "border-ig-mid/50 bg-white"
              }`}
            >
              {needsPumps && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
            </span>
            <span className="text-sm leading-relaxed text-ig-abyss">
              ¿Requiere revisión preventiva de motobombas / cuarto de bombas?
            </span>
          </label>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-sm border border-[#B42318]/30 bg-[#FDF2F2] px-4 py-3 text-sm text-[#8F1D1D]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ig-primary px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Enviar solicitud por WhatsApp</span>
        </button>
      </form>

      {/* Vista previa del mensaje sobre Azul Profundo */}
      <aside
        aria-label="Vista previa del mensaje de WhatsApp"
        className="flex flex-col border-t border-ig-mid/25 bg-ig-abyss p-6 text-white sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0"
      >
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-ig-sky">
          Resumen técnico
        </p>
        <p className="mt-2 font-heading text-base font-semibold text-white">
          Dirigido a {BRAND.technicalDirector}
        </p>
        <p className="tabular-data mt-1 text-xs text-white/70">
          {BRAND.legalName} · WhatsApp {BRAND.whatsappDisplay}
        </p>

        <div className="mt-6 flex-1">
          <div
            aria-live="polite"
            className="whitespace-pre-line rounded-sm border border-ig-mid/25 bg-white/[0.04] p-5 text-sm leading-relaxed text-white/90"
          >
            {message}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs leading-relaxed text-white/68">
            {copied
              ? "Resumen copiado al portapapeles. Pégalo en el chat de WhatsApp."
              : "Al enviar se abre el chat oficial de WhatsApp Business y se copia este resumen para pegarlo."}
          </p>
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-ig-mid/40 px-3 py-1.5 text-xs font-medium text-ig-sky transition-colors hover:border-white hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Copiar resumen</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
