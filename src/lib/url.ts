const rawBase = import.meta.env.BASE_URL || "/";

export const basePath = rawBase === "/" ? "" : rawBase.replace(/\/+$/, "");

export function withBase(path = ""): string {
  const normalized = path.replace(/^\/+/, "");
  return normalized ? `${basePath}/${normalized}` : `${basePath}/`;
}
