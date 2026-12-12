import fs from "fs";
import path from "path";

/**
 * Resuelve en el servidor la fotografía del páramo en /public/images/paramo/.
 * Si el archivo específico aún no existe, usa automáticamente la fotografía real
 * de respaldo para evitar 404 en SSR y garantizar continuidad visual inmediata.
 */
export function resolveParamoPhoto(
  primaryPublicPath: string,
  fallbackPublicPath: string
): string {
  const relative = primaryPublicPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relative);
  return fs.existsSync(fullPath) ? primaryPublicPath : fallbackPublicPath;
}
