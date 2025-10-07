import { cn } from "@/lib/utils";

export function RequiredAsterisk({ className }: { className?: string }) {
  return <span className={cn("text-red-500 font-medium", className)}> *</span>;
}
