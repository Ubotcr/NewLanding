export interface TestimonialMetric {
  value: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  product: "admision" | "estandarizadas";
  context: string;
  quote: string;
  author: string;
  role: string;
  usedFeatures: string[];
  metrics?: TestimonialMetric[];
}

export const testimonials: TestimonialItem[] = [
  {
    id: "ucr-computacion-2027",
    product: "admision",
    context: "Caso real · Admisión UCR 2026–2027",
    quote:
      "La verdad todo está muy bueno: los exámenes ayudan muchísimo, la página va muy fluida y nunca se me pegó ni duró cargando nada.",
    author: "Estudiante admitido",
    role: "Primer ingreso UCR 2027 · Bach. en Computación (Rodrigo Facio)",
    usedFeatures: ["Simulacros PAA", "FlipCards"],
    metrics: [
      { value: "91.11%", label: "Ítems correctos en la PAA" },
      { value: "678.78", label: "Nota de admisión UCR" },
      { value: "82.47", label: "Promedio de colegio" },
    ],
  },
];
