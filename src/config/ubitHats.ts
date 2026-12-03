export type UbitHatId = "grad" | "christmas" | "none";

export interface UbitHatEntry {
  id: UbitHatId;
  ariaRest: string;
  ariaWave: string;
  kind: "raster-grad" | "svg-christmas" | "none";
}

export const ubitHats: Record<UbitHatId, UbitHatEntry> = {
  grad: {
    id: "grad",
    ariaRest: "Ubit con birrete de graduación",
    ariaWave: "Ubit con birrete de graduación saludando",
    kind: "raster-grad",
  },
  christmas: {
    id: "christmas",
    ariaRest: "Ubit con gorro navideño",
    ariaWave: "Ubit con gorro navideño saludando",
    kind: "svg-christmas",
  },
  none: {
    id: "none",
    ariaRest: "Ubit",
    ariaWave: "Ubit saludando",
    kind: "none",
  },
};

export function resolveUbitHat(
  hat: UbitHatId | boolean | undefined,
  fallback: UbitHatId,
): UbitHatEntry {
  if (hat === undefined) return ubitHats[fallback];
  if (typeof hat === "boolean") {
    return hat ? ubitHats.grad : ubitHats.none;
  }
  return ubitHats[hat] ?? ubitHats[fallback];
}
