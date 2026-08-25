import { WorkflowPanels } from "@/components/sections/workflow-panels";
import { MediaCardGrid } from "@/components/ui/media-card-grid";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Contenido de cada pestaña de «Módulos de Aurora».
 *
 * Antes eran tres secciones independientes de la página; ahora comparten
 * cabecera y conviven bajo las pestañas, por eso aquí solo va el interior:
 * titular, descripción y tarjetas, sin envoltorio de sección.
 */

/** Titular a la izquierda y descripción a la derecha, como en el diseño. */
function PanelHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
      <h3 className="max-w-[15em] text-h3 text-brand lg:text-h2">{title}</h3>
      <p className="text-body-lg text-ink-body lg:pt-2">{description}</p>
    </div>
  );
}

/** Assets en `public/section3/`. */
export async function CustomerServicePanel() {
  const { growth: t } = await getDictionary();

  return (
    <>
      <PanelHeader title={t.title} description={t.description} />
      <MediaCardGrid
        className="mt-12 md:grid-cols-2 lg:mt-16"
        cards={[t.customerCare, t.pqrs]}
        image={{
          width: 1656,
          height: 1569,
          sizes: "(min-width: 768px) 590px, 100vw",
        }}
      />
    </>
  );
}

/** Assets en `public/section4/`. */
export async function OperationsPanel() {
  const { workflows: t } = await getDictionary();

  return (
    <>
      <PanelHeader title={t.title} description={t.description} />
      <WorkflowPanels
        className="mt-12 lg:mt-16"
        expandLabel={t.expandLabel}
        panels={[t.schedule, t.certificates, t.procedures, t.collections]}
      />
    </>
  );
}

/** Assets en `public/section5/`. */
export async function MarketingPanel() {
  const { marketing: t } = await getDictionary();

  return (
    <>
      <PanelHeader title={t.title} description={t.description} />
      <MediaCardGrid
        className="mt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        cards={[t.campaigns, t.leads, t.sales]}
        image={{
          width: 1077,
          height: 1077,
          sizes: "(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw",
        }}
      />
    </>
  );
}
