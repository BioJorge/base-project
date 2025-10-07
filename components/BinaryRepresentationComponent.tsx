import { cn } from "@/lib/utils";

export const BinaryRepresentationComponent = ({
  className,
  binaryValue,
  labelTrue,
  labelFalse,
}: {
  className?: string;
  binaryValue: boolean;
  labelTrue: string;
  labelFalse: string;
}) => {
  return (
    <div
      className={cn(
        "px-4 py-1.5 rounded-full text-xs font-medium w-fit",
        binaryValue ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800",
        className
      )}
    >
      <span className="text-sm">{binaryValue ? labelTrue : labelFalse}</span>
    </div>
  );
};
