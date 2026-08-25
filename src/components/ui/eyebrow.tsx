import { cn } from "@/lib/utils";

type EyebrowProps = React.ComponentProps<"p">;

/** Antetítulo con guion: la línea corta y el texto que preceden a un titular. */
export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn("flex items-center gap-3 text-body text-brand", className)}
      {...props}
    >
      <span aria-hidden className="h-px w-8 bg-brand" />
      {children}
    </p>
  );
}
