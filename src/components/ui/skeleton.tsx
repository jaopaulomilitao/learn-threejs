// loading placeholder: a flat muted block. no animate-pulse (docs/identidade/06-componentes.md#skeleton)
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("rounded-lg bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
