import { ClosingCta } from "@/components/sections/closing-cta";
import { CustomerService } from "@/components/sections/customer-service";
import { Data } from "@/components/sections/data";
import { ExploreAurora } from "@/components/sections/explore-aurora";
import { Faq } from "@/components/sections/faq";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Implementation } from "@/components/sections/implementation";
import { Industries } from "@/components/sections/industries";
import { Modules } from "@/components/sections/modules";
import { Security } from "@/components/sections/security";
import { Insights } from "@/components/sections/insights";
import { Stats } from "@/components/sections/stats";
import { WhyAurora } from "@/components/sections/why-aurora";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

/**
 * Landing de Aurora. Cada sección del diseño vive en
 * `src/components/sections/` y se compone aquí en orden.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  return (
    <>
      <CustomerService locale={lang} />
      <Stats />
      <ExploreAurora />
      <WhyAurora />
      <HowItWorks />
      <Data />
      <Modules locale={lang} />
      <Insights />
      <Industries />
      <Security />
      <Implementation />
      <Faq />
      <ClosingCta locale={lang} />
    </>
  );
}
