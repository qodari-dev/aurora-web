import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";

/** Banda de métricas, justo debajo del hero. Sin imágenes: solo tipografía. */
export async function Stats() {
  const { stats: t } = await getDictionary();

  const items = [t.productivity, t.tasks, t.savings, t.availability];

  return (
    <Section
      id="resultados"
      spacing="none"
      className="bg-surface-alt py-16 lg:py-20"
    >
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex min-h-34 flex-col items-center justify-center rounded-panel bg-brand p-4 text-center"
          >
            <p className="text-h3 text-ink-inverse lg:text-h2">{item.value}</p>
            {/* Sin `text-balance`: el diseño llena la primera línea y baja el
                resto, en vez de repartir las líneas por igual. */}
            <p className="mt-2 text-body text-ink-inverse">{item.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
