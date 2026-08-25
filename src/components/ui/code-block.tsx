import { cn } from "@/lib/utils";

/**
 * Bloque de código con resaltado de sintaxis.
 *
 * Sustituye a la exportación en imagen del diseño: así el texto es nítido a
 * cualquier zoom, se puede seleccionar y copiar, pesa unos pocos KB en vez de
 * decenas, y los comentarios se traducen como cualquier otro texto.
 *
 * El resaltado va escrito a mano en JSX en lugar de con un resaltador: el
 * fragmento es fijo y traer una librería de sintaxis para nueve líneas no sale
 * a cuenta.
 */

type CodeBlockProps = {
  /** Nombre del archivo en la barra de título. */
  filename: string;
  /** Texto accesible: quien no ve el bloque necesita saber qué muestra. */
  label: string;
  children: React.ReactNode;
  className?: string;
};

export function CodeBlock({
  filename,
  label,
  children,
  className,
}: CodeBlockProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-card bg-brand font-mono",
        className,
      )}
    >
      <figcaption className="flex items-center gap-4 px-6 pt-6 pb-2">
        <span aria-hidden className="flex gap-2">
          <Dot className="bg-[#e5606b]" />
          <Dot className="bg-[#e5b94e]" />
          <Dot className="bg-[#3cc08a]" />
        </span>
        <span className="text-body-sm text-code-text">{filename}</span>
      </figcaption>

      {/* `overflow-x-auto`: en móvil el código no cabe y debe poder deslizarse
          en lugar de romper el ancho de la página. */}
      <pre className="overflow-x-auto px-6 pt-4 pb-6 text-body-sm leading-relaxed text-code-text">
        <code aria-label={label}>{children}</code>
      </pre>
    </figure>
  );
}

function Dot({ className }: { className: string }) {
  return <span className={cn("size-3 rounded-pill", className)} />;
}

/* Piezas del resaltado. Nombradas por su papel en el lenguaje, no por color,
   para que cambiar el tema no obligue a tocar el fragmento. */
export const Keyword = ({ children }: { children: React.ReactNode }) => (
  <span className="text-code-keyword">{children}</span>
);

export const Str = ({ children }: { children: React.ReactNode }) => (
  <span className="text-code-string">{children}</span>
);

export const Fn = ({ children }: { children: React.ReactNode }) => (
  <span className="text-code-string">{children}</span>
);

export const Prop = ({ children }: { children: React.ReactNode }) => (
  <span className="text-code-property">{children}</span>
);

export const Comment = ({ children }: { children: React.ReactNode }) => (
  <span className="text-code-comment">{children}</span>
);
