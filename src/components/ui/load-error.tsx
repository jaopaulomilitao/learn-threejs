import { CircleAlert, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LoadErrorProps {
  message: string;
  onRetry: () => void;
  className?: string;
}

// tells that a screen's data did not load and offers to try again
export function LoadError({ message, onRetry, className }: LoadErrorProps) {
  return (
    <div className={cn("flex flex-col items-start gap-4", className)}>
      <p role="alert" className="flex items-start gap-2 text-sm text-destructive">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {message}
      </p>
      <Button variant="secondary" onClick={onRetry}>
        <RotateCw /> Tentar de novo
      </Button>
    </div>
  );
}
