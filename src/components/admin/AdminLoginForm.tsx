"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BRAND } from "@/lib/constants";

interface AdminLoginFormProps {
  usingDefaultDevPassword: boolean;
}

export function AdminLoginForm({
  usingDefaultDevPassword,
}: AdminLoginFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password.trim()) {
      setError("Ingresa la contraseña de administración.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "No se pudo iniciar sesión.");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Error de conexión al verificar credenciales.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-md border border-ig-mid/30 bg-white p-7 sm:p-9">
      <div className="border-b border-ig-mid/25 pb-5">
        <BrandLogo variant="color" href={null} />
      </div>

      <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-ig-primary">
        Panel privado
      </p>
      <h1 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ig-abyss">
        Acceso administrativo
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ig-slate">
        Emisión de certificados sanitarios y control de renovaciones a 6 meses
        de {BRAND.napName}.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-password"
            className="block text-sm font-medium text-ig-abyss"
          >
            Contraseña de administrador
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa ADMIN_PASSWORD"
            className="mt-1.5 w-full rounded-md border border-ig-mid/40 bg-white px-3.5 py-3 text-sm text-ig-abyss focus:border-ig-primary focus:outline-none"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-sm border border-[#C73838]/30 bg-[#FDF2F2] px-3.5 py-2.5 text-xs font-medium text-[#8F1D1D]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ig-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-ig-abyss disabled:opacity-60"
        >
          <span>{loading ? "Verificando..." : "Ingresar al panel"}</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </form>

      {usingDefaultDevPassword && (
        <div className="mt-6 flex items-start gap-2.5 rounded-sm border border-ig-mid/35 bg-ig-mist p-3.5 text-xs leading-relaxed text-ig-abyss">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-ig-primary"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>
            Modo desarrollo sin{" "}
            <code className="font-semibold">ADMIN_PASSWORD</code> en{" "}
            <code className="font-semibold">.env.local</code>. Clave temporal:{" "}
            <code className="font-semibold">DoctorAgua2026!</code>
          </p>
        </div>
      )}
    </div>
  );
}
