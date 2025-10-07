import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export const SectionTitle = ({
  title,
  withSeparator = false,
  className,
  children,
}: {
  title: string | React.ReactNode;
  withSeparator?: boolean;
  className?: string;
  children?: React.ReactNode;
}) => {
  if (children && withSeparator) {
    return (
      <div className={cn("flex flex-col gap-2 py-2 w-full", className)}>
        <div
          className={cn(
            "flex justify-between items-center gap-2 py-2 w-full",
            className
          )}
        >
          <h2 className="text-lg font-semibold">{title}</h2>
          {children}
        </div>
        <Separator />
      </div>
    );
  }

  if (withSeparator) {
    return (
      <div className={cn("flex flex-col gap-2 py-2 w-full", className)}>
        <h2 className="text-lg font-semibold">{title}</h2>
        <Separator />
      </div>
    );
  }

  return (
    <h2
      className={cn(
        "text-lg font-semibold w-full border-b-2 border-gray-200",
        className
      )}
    >
      {title}
    </h2>
  );
};
