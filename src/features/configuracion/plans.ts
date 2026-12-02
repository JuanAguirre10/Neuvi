// Planes de Neuvi. El Plan Centro tiene precio de lista; el Plan Individual sigue
// "por definir" y su activación se coordina por WhatsApp.
// Se usa en la landing (#planes) y en /app/configuracion/plan.

export const PRICE_PENDING_LABEL = "Precio por definir";
/** Prueba gratuita: 3 meses (90 días) con acceso completo. */
export const TRIAL_DAYS = 90;
export const TRIAL_LABEL = "3 meses";

export type PlanKey = "INDIVIDUAL" | "CENTRO";

export type PlanPrice = {
  /** "S/ 289" */
  amount: string;
  /** "al mes por centro" */
  period: string;
  /** Detalle bajo el precio. */
  detail: string;
};

export type PlanInfo = {
  key: PlanKey;
  name: string;
  audience: string;
  description: string;
  /** Nota de cobro que acompaña al precio. */
  billingNote: string;
  /** Precio de lista. Sin precio se muestra "Precio por definir". */
  price?: PlanPrice;
  features: string[];
  /** Destino de registro desde la landing. */
  signupHref: string;
};

export const PLANS: PlanInfo[] = [
  {
    key: "INDIVIDUAL",
    name: "Plan Individual",
    audience: "Psicólogo independiente",
    description: "Para quien atiende por su cuenta y quiere ordenar su consulta desde la computadora o el celular.",
    billingNote: "Para un profesional",
    features: [
      "Agenda personal con validación de cruces",
      "Pacientes, historia clínica y notas de evolución",
      "Paquetes de sesiones y registro de pagos",
      "Aviso automático de renovación",
      "Recordatorios por WhatsApp con plantillas editables",
      "Reportes básicos de sesiones e ingresos",
    ],
    signupHref: "/registro",
  },
  {
    key: "CENTRO",
    name: "Plan Centro Psicológico",
    audience: "Centros con varios profesionales",
    description: "Para centros que coordinan varios psicólogos, consultorios y recepción en un mismo lugar.",
    billingNote: "Precio fijo por centro",
    price: {
      amount: "S/ 289",
      period: "al mes por centro",
      detail: "Incluye hasta 10 psicólogos. Desde el 11.º, S/ 40 al mes por cada uno. IGV incluido.",
    },
    features: [
      "Todo lo del Plan Individual",
      "Varios psicólogos, consultorios y recepción",
      "Roles y permisos: administrador, psicólogo y recepción",
      "Agenda sin cruces por profesional y por consultorio",
      "Caja consolidada con pagos por método",
      "Reportes de sesiones, inasistencias, ingresos y pacientes",
    ],
    signupHref: "/registro?tipo=centro",
  },
];

/** Se muestra cuando Neuvi suspendió o canceló la cuenta (falta de pago u otro motivo). */
export const SUSPENDED_MESSAGE =
  "El acceso de tu cuenta está suspendido. Escríbenos por WhatsApp para regularizarlo: tus datos se conservan.";

export const TRIAL_FEATURES = [
  `Acceso completo durante ${TRIAL_LABEL}`,
  "Sin tarjeta de crédito",
  "Tus datos se conservan al activar tu plan",
  "Acompañamiento por WhatsApp",
];
