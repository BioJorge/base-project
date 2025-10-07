import { ShieldAlert } from "lucide-react";
import { ReactNode } from "react";

export type UnauthorizedContentProps = {
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
};

export default function UnauthorizedContent({
  title = "Access Denied",
  subtitle = "You do not have permission to view this page.",
  icon = <ShieldAlert size={120} strokeWidth={1} className="text-red-500" />,
}: UnauthorizedContentProps) {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center gap-4 text-center p-8 border rounded-md shadow-md">
      {icon && <div className="text-6xl text-muted-foreground">{icon}</div>}
      <h1 className="text-2xl font-semibold text-destructive">{title}</h1>
      {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
