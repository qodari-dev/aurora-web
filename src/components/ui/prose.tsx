import { cn } from "@/lib/utils";

type ProseProps = React.ComponentProps<"div">;

/**
 * Tipografía para texto largo (páginas legales).
 *
 * Es el único sitio donde la página usa Gotham: Clash Display está dibujada
 * para rótulos e interfaz, y a 16px durante veinte párrafos cansa.
 *
 * El ancho busca un máximo de unos 70 caracteres por línea, que es lo que
 * manda para la legibilidad. Antes estaba escrito como `72ch` y no lo cumplía:
 * `ch` mide el ancho del cero, más ancho que la letra media, así que esas
 * «72» salían a 105 caracteres reales —media línea de más en un documento de
 * doce mil píxeles—. Medido en el navegador sobre ocho párrafos del texto de
 * términos, con Gotham a 16px: 38rem → 80, 36rem → 77, 34rem → 71.
 *
 * Estiliza los elementos descendientes en vez de exigir clases en cada uno,
 * para que el contenido pueda venir de un archivo de texto sin saber nada
 * del diseño.
 */
export function Prose({ className, ...props }: ProseProps) {
  return (
    <div
      className={cn(
        "max-w-[34rem] font-corporate text-body text-ink-muted",
        "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-support [&_h2]:text-h3 [&_h2]:text-ink",
        "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:font-support [&_h3]:text-h4 [&_h3]:font-semibold [&_h3]:text-ink",
        "[&_p]:mt-4 [&_p]:leading-relaxed",
        "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6",
        "[&_li]:mt-2 [&_li]:leading-relaxed",
        "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2",
        "[&_strong]:font-medium [&_strong]:text-ink",
        className,
      )}
      {...props}
    />
  );
}
