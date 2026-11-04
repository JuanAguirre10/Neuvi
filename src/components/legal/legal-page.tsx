import Link from "next/link";
import { Info } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { LEGAL_UPDATED_LABEL } from "@/lib/legal";
import { NEUVI_WHATSAPP, formatPhone, neuviContactLink } from "@/lib/whatsapp";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** Plantilla de /terminos y /privacidad: índice lateral y secciones numeradas. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  related,
}: {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  sections: LegalSection[];
  related: { href: string; label: string };
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="bg-sky-wash border-b">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-xs font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-brand-navy-deep sm:text-4xl">{title}</h1>
            <p className="mt-3 text-sm text-muted-foreground">Última actualización: {LEGAL_UPDATED_LABEL}</p>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[15rem_1fr] lg:gap-14 lg:py-14">
          <nav aria-label="Contenido" className="hidden lg:block">
            <div className="sticky top-24 grid gap-1 text-sm">
              <p className="mb-1 font-semibold text-brand-navy-deep">Contenido</p>
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`} className="rounded-md py-1 text-muted-foreground hover:text-primary">
                  {i + 1}. {s.title}
                </a>
              ))}
              <Link href={related.href} className="mt-4 font-medium text-primary hover:underline">
                {related.label} →
              </Link>
            </div>
          </nav>

          <article className="min-w-0 max-w-3xl">
            <div className="flex gap-3 rounded-xl border border-brand-sky/50 bg-secondary/50 p-4 text-sm text-brand-navy">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              <p>
                Neuvi está en etapa de validación (MVP). Los datos registrales del titular del servicio (razón social, RUC y
                domicilio) se publicarán en esta página al constituirse la empresa. Mientras tanto, la vía de contacto
                oficial es el WhatsApp{" "}
                <a href={neuviContactLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                  {formatPhone(NEUVI_WHATSAPP)}
                </a>
                .
              </p>
            </div>

            <div className="legal-prose mt-8">{intro}</div>

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mt-10 scroll-mt-24">
                <h2 className="text-xl font-semibold text-brand-navy-deep">
                  {i + 1}. {s.title}
                </h2>
                <div className="legal-prose mt-3">{s.body}</div>
              </section>
            ))}

            <p className="mt-12 border-t pt-6 text-sm text-muted-foreground lg:hidden">
              Consulta también:{" "}
              <Link href={related.href} className="font-medium text-primary hover:underline">
                {related.label}
              </Link>
            </p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
