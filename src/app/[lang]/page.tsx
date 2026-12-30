import { ClosingCta } from "@/components/sections/closing-cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Industries } from "@/components/sections/industries";
import { Modules } from "@/components/sections/modules";
import { Overview } from "@/components/sections/overview";
import { Platform } from "@/components/sections/platform";
import { Security } from "@/components/sections/security";
import { WhyAurora } from "@/components/sections/why-aurora";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

/**
 * Landing de Aurora. Cada sección del diseño vive en
 * `src/components/sections/` y se compone aquí en orden.
 *
 * El orden alterna los dos fondos de la marca (noche / platino) sección a
 * sección: es lo que marca el ritmo de la página, así que al insertar una
 * nueva hay que respetar la alternancia.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  return (
    <>
      <Hero locale={lang} />
      <WhyAurora />
      <Overview locale={lang} />
      <HowItWorks />
      <Modules locale={lang} />
      <Platform locale={lang} />
      <Industries />
      <Security locale={lang} />
      <Faq />
      <ClosingCta locale={lang} />
    </>
  );
}
