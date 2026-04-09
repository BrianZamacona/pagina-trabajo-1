const env = import.meta.env;

const readPublicEnv = (key: string, fallback: string) => {
  const value = (env as Record<string, string | undefined>)[key];
  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }

  return fallback;
};

export const siteConfig = {
  brand: readPublicEnv("PUBLIC_BRAND_NAME", "NexoForge Software"),
  legalName: readPublicEnv("PUBLIC_LEGAL_NAME", "NexoForge Software SA de CV"),
  baseUrl: readPublicEnv("PUBLIC_SITE_URL", "https://nexoforge.dev"),
  email: readPublicEnv("PUBLIC_CONTACT_EMAIL", "contacto@nexoforge.dev"),
  phone: readPublicEnv("PUBLIC_CONTACT_PHONE", "+52 667 123 4567"),
  location: readPublicEnv("PUBLIC_LOCATION", "Mexico y servicios remotos globales"),
  tagline: readPublicEnv(
    "PUBLIC_TAGLINE",
    "Desarrollo de software a medida, modernizacion y seguridad aplicada",
  ),
};

export const services = [
  {
    title: "Desarrollos desde 0",
    description:
      "Arquitectura, UX/UI, backend, integraciones y despliegue para construir plataformas escalables desde una idea inicial.",
  },
  {
    title: "Evolucion de sistemas ya funcionales",
    description:
      "Refactor, modernizacion, nuevas funcionalidades y optimizacion sin detener la operacion del negocio.",
  },
  {
    title: "Soluciones para cualquier necesidad",
    description:
      "Automatizacion, analitica, APIs, microservicios, IA aplicada y proyectos a medida alineados a objetivos reales.",
  },
];

export const owaspPractices = [
  "Modelado de amenazas y requisitos de seguridad desde la fase de diseño.",
  "Controles alineados a OWASP Top 10 y OWASP ASVS para prevenir vulnerabilidades críticas.",
  "Validación de entradas, salida segura y sanitización para bloquear inyecciones y XSS.",
  "Autenticación robusta, gestión de sesiones segura y control de acceso por principio de mínimo privilegio.",
  "Pipeline DevSecOps con análisis estático/dinámico y revisiones de dependencias.",
  "Cabeceras de seguridad, monitoreo, trazabilidad y plan de respuesta a incidentes.",
];

export const processSteps = [
  "Descubrimiento técnico y de negocio.",
  "Diseño de arquitectura y backlog priorizado.",
  "Construcción iterativa con pruebas automatizadas.",
  "Aseguramiento de calidad, hardening y despliegue.",
  "Soporte evolutivo con mejora continua.",
];

export const engineeringPractices = [
  {
    title: "OWASP + ASVS",
    detail: "Controles de seguridad de aplicación y hardening en despliegue.",
    evidence: "Headers de seguridad y divulgación responsable publicados.",
  },
  {
    title: "DevSecOps",
    detail: "Análisis continuo de calidad y seguridad en CI.",
    evidence: "Pipeline con SonarQube, Lighthouse y validación de headers en producción.",
  },
  {
    title: "Supply Chain Security",
    detail: "Control de dependencias y revisión automática de vulnerabilidades.",
    evidence: "Auditoría de dependencias y updates automáticos configurados.",
  },
  {
    title: "Accesibilidad (WCAG)",
    detail: "Interacciones accesibles para teclado y reducción de movimiento.",
    evidence: "Estados de foco visibles y soporte para prefers-reduced-motion.",
  },
  {
    title: "SEO Técnico",
    detail: "Base semántica y metadatos para indexación y visibilidad.",
    evidence: "Canonical, OG/Twitter, robots, sitemap y datos estructurados.",
  },
];
