export type SeasonalTheme = "none" | "christmas";

/**
 * Cambiá este valor a "none" al finalizar la temporada navideña para volver
 * automáticamente al birrete clásico de Ubit y ocultar la nieve y las luces.
 */
export const SEASONAL_THEME: SeasonalTheme = "christmas";

export const isChristmas = SEASONAL_THEME === "christmas";

export const defaultUbitHat = isChristmas ? "christmas" : "grad";

export const seasonalGreeting = isChristmas
  ? "¡Felices fiestas! Aprovechá un rato libre para repasar a tu ritmo."
  : null;
