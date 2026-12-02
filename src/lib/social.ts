// Redes sociales y correo de Neuvi. Se muestran en el pie de la landing.

export const NEUVI_EMAIL = "hola@neuvi.pe";

export type SocialNetwork = "facebook" | "instagram" | "tiktok";

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  handle: string;
  href: string;
};

export const NEUVI_SOCIAL: SocialLink[] = [
  { network: "facebook", label: "Facebook", handle: "/neuvi.pe", href: "https://www.facebook.com/neuvi.pe" },
  { network: "instagram", label: "Instagram", handle: "@neuvi.pe", href: "https://www.instagram.com/neuvi.pe" },
  { network: "tiktok", label: "TikTok", handle: "@neuvi.pe", href: "https://www.tiktok.com/@neuvi.pe" },
];
