import { cn } from "@/lib/utils";
import { ClassValue } from "clsx";
import { X, ArrowLeft, LucideIcon } from "lucide-react";
import { Button } from "./ui/button";

type GoBackButtonProps = {
  variant?: "icon" | "icon + label" | "label";
  customFunction?: VoidFunction;
  className?: ClassValue[] | string;
  icon?: LucideIcon;
};

export default function GoBackButton({
  variant = "icon",
  customFunction,
  className,
  icon = X,
}: GoBackButtonProps) {
  const handleClickFunction =
    customFunction ??
    (() => {
      if (typeof window !== "undefined" && window.history.length > 1) {
        window.history.back();
      }
    });

  if (variant === "icon") {
    const IconComponent = icon;

    return (
      <IconComponent
        size={24}
        strokeWidth={2}
        onClick={handleClickFunction}
        className={cn(
          "absolute right-0 top-0 transition-colors hover:scale-110 hover:text-red-400 cursor-pointer hover:font-bold",
          className
        )}
      />
    );
  }

  if (variant === "icon + label") {
    const IconComponent = icon === X ? ArrowLeft : icon;

    return (
      <Button
        onClick={handleClickFunction}
        variant="ghost"
        className={cn("flex items-center gap-2", className)}
      >
        <IconComponent size={20} strokeWidth={1} />
        <span>Back</span>
      </Button>
    );
  }

  if (variant === "label") {
    return (
      <Button
        onClick={handleClickFunction}
        variant="ghost"
        className={cn(className)}
      >
        Back
      </Button>
    );
  }

  return null;
}
