export type ProductKey = "estandarizadas" | "admision";

export interface ProductScreenshot {
  id: string;
  product: ProductKey;
  productLabel: string;
  src: string;
  title: string;
  caption: string;
  featured?: boolean;
}

export const productScreenshots: ProductScreenshot[] = [
  {
    id: "estandarizadas-practica",
    product: "estandarizadas",
    productLabel: "Estandarizadas",
    src: "/images/promo/estandarizadasPractica.png",
    title: "Práctica por tema",
    caption:
      "Elegí un tema habilitado de Matemáticas y resolvé ejercicios con retroalimentación clara.",
    featured: true,
  },
  {
    id: "estandarizadas-tutor",
    product: "estandarizadas",
    productLabel: "Estandarizadas",
    src: "/images/promo/estandarizadasTutor.png",
    title: "Tutor de Matemáticas",
    caption:
      "Consultá dudas paso a paso, pedí ejemplos o revisá tu procedimiento sin quedarte pegado.",
    featured: true,
  },
  {
    id: "estandarizadas-inicio",
    product: "estandarizadas",
    productLabel: "Estandarizadas",
    src: "/images/promo/estandarizadasInicio.png",
    title: "Inicio del piloto",
    caption:
      "Vista principal de Ubot Estandarizadas con acceso rápido a temas, examen diario y materiales.",
  },
  {
    id: "admision-inicio",
    product: "admision",
    productLabel: "Admisión",
    src: "/images/promo/admisionInicio.png",
    title: "Inicio y racha diaria",
    caption:
      "Inicio de Ubot Admisión con racha diaria, diagnóstico y acceso rápido a tus prácticas.",
    featured: true,
  },
  {
    id: "admision-ruta",
    product: "admision",
    productLabel: "Admisión",
    src: "/images/promo/rutaAprendizaje.png",
    title: "Ruta de Aprendizaje",
    caption:
      "Caminos y lecciones guiadas para avanzar de forma ordenada en razonamiento.",
    featured: true,
  },
  {
    id: "admision-lobby",
    product: "admision",
    productLabel: "Admisión",
    src: "/images/promo/lobbyExamen.png",
    title: "Simulacros con tiempo real",
    caption:
      "Lobby de exámenes para entrenar bajo el formato y ritmo de UCR, UNA y TEC.",
    featured: true,
  },
  {
    id: "admision-torre",
    product: "admision",
    productLabel: "Admisión",
    src: "/images/promo/torreRetos.png",
    title: "Torre de Retos",
    caption:
      "Subí niveles resolviendo retos diarios y medí tu constancia en cada sesión.",
  },
  {
    id: "admision-audio",
    product: "admision",
    productLabel: "Admisión",
    src: "/images/promo/audioChat.png",
    title: "Chat con explicación en audio",
    caption:
      "Resolvé dudas de razonamiento en el chat de Ubot, incluso con audio generado.",
  },
  {
    id: "admision-ranking",
    product: "admision",
    productLabel: "Admisión",
    src: "/images/promo/rankingUnificado.png",
    title: "Ranking unificado",
    caption:
      "Ranking global de exámenes ordenado por ELO para medir tu progreso frente a otros estudiantes.",
    featured: true,
  },
];

export function getScreenshots(
  filter: "all" | ProductKey = "all",
): ProductScreenshot[] {
  if (filter === "all") {
    return productScreenshots.filter((item) => item.featured);
  }
  return productScreenshots.filter((item) => item.product === filter);
}
