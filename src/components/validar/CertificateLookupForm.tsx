"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { trackCertificateLookup } from "@/lib/analytics";
import { ROUTES } from "@/lib/constants";

export function CertificateLookupForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) {
      setError(
        "Ingresa el código del certificado (ej. DA-2026-LM0053-7K9P) para verificar su vigencia."
      );
      return;
    }
    setError(null);
    trackCertificateLookup(cleaned);
    router.push(ROUTES.validateCode(cleaned));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <label
        htmlFor="certificate-code"
        className="block text-sm font-medium text-ig-abyss"
      >
        Código del certificado sanitario
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ig-slate"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            id="certificate-code"
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Ej. DA-2026-LM0053-7K9P"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "certificate-code-error" : "certificate-code-hint"}
            className="tabular-data w-full rounded-md border border-ig-mid/40 bg-white py-3.5 pl-10 pr-4 text-sm font-medium uppercase tracking-[0.04em] text-ig-abyss placeholder:normal-case placeholder:tracking-normal placeholder:font-normal placeholder:text-ig-slate/70 focus:border-ig-primary focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-ig-primary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ig-abyss"
        >
          <span>Validar ahora</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <p id="certificate-code-hint" className="text-xs text-ig-slate">
        Formato oficial: DA-[AÑO]-[CONSECUTIVO]-[HASH4]. También puedes escanear
        el código QR impreso en el certificado.
      </p>

      {error && (
        <p id="certificate-code-error" role="alert" className="text-sm font-medium text-[#8F1D1D]">
          {error}
        </p>
      )}
    </form>
  );
}
