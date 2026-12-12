"use client";

import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

interface ParamoPhotoProps {
  src: string;
  /** Fotografía local alternativa si el archivo principal aún no está en public/images/paramo/. */
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  fallbackTone?: "dark" | "light";
  quietFallback?: boolean;
}

export function ParamoPhoto({
  src,
  fallbackSrc,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  fallbackTone = "light",
  quietFallback = false,
}: ParamoPhotoProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setFailed(false);
  }, [src]);

  const fileName = src.split("/").pop();
  const isDark = fallbackTone === "dark";
  const hasExplicitPosition = /\b(absolute|fixed|sticky)\b/.test(className);

  function handleError() {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  }

  return (
    <div
      className={`${hasExplicitPosition ? "" : "relative"} overflow-hidden ${
        isDark ? "bg-ig-abyss" : "bg-ig-mist"
      } ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className={`absolute inset-0 flex items-end p-4 ${
            isDark ? "bg-ig-abyss" : "bg-ig-mist"
          }`}
        >
          {!quietFallback && (
            <span
              className={`inline-flex min-w-0 max-w-full items-start gap-1.5 break-all rounded-sm border px-2 py-1 text-[0.6875rem] font-medium ${
                isDark
                  ? "border-ig-mid/30 bg-white/10 text-white/75"
                  : "border-ig-mid/25 bg-white text-ig-slate"
              }`}
            >
              <ImageOff className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Fotografía pendiente: {fileName}
            </span>
          )}
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={activeSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          onError={handleError}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
