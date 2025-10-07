import React from "react";
import { cn } from "@/lib/utils";
import ActionButton from "@/components/ActionButton";
import { Edit, LucideIcon, Trash2 } from "lucide-react";
import { IconComponent } from "@/types/icons";

interface NuAuraStandardButtonProps {
  onClick: () => void;
  label?: string | React.ReactNode;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  buttonClassName?: string;
  disabled?: boolean;
  showConfirmation?: boolean;
  confirmMessage?: string;
  icon?: IconComponent;
  iconClassName?: string;
  iconSize?: number;
}

function NuAuraStandardButton({
  onClick,
  label,
  variant = "default",
  buttonClassName = "",
  disabled = false,
  showConfirmation = false,
  confirmMessage = "Are you sure?",
  icon: Icon, // <-- componente
  iconClassName = "",
  iconSize = 24,
}: NuAuraStandardButtonProps) {
  return (
    <ActionButton
      onClick={onClick}
      variant={variant}
      className={cn("flex items-center gap-2 group", buttonClassName)}
      disabled={disabled}
      showConfirmation={showConfirmation}
      confirmMessage={confirmMessage}
    >
      {Icon && (
        <Icon
          size={iconSize}
          className={cn(
            "group-hover:scale-120 transition-all duration-300",
            iconClassName
          )}
        />
      )}
      {label}
    </ActionButton>
  );
}

export const CallToActionButton = (props: NuAuraStandardButtonProps) => (
  <NuAuraStandardButton {...props} />
);

export const GenericButton = (props: NuAuraStandardButtonProps) => (
  <NuAuraStandardButton {...props} variant="outline" />
);

export const DeleteButton = (props: NuAuraStandardButtonProps) => (
  <NuAuraStandardButton
    {...props}
    icon={Trash2}
    showConfirmation={true}
    confirmMessage="Are you sure you want to delete this item?"
    buttonClassName="group text-red-600 bg-red-100 hover:text-red-800 hover:bg-red-200 p-0 m-0"
    iconClassName="group-hover:text-red-800 group-hover:scale-120 transition-all duration-300"
  />
);

export const EditButton = (props: NuAuraStandardButtonProps) => (
  <NuAuraStandardButton
    {...props}
    variant="outline"
    icon={Edit}
    buttonClassName="group text-blue-600 bg-blue-100 hover:text-blue-800 hover:bg-blue-200 p-0 m-0"
    iconClassName="group-hover:text-blue-800 group-hover:scale-120 transition-all duration-300"
  />
);

export const BinaryOutcomeButton = (
  props: NuAuraStandardButtonProps & {
    statusTo: "toPositive" | "toNegative";
  }
) => {
  const classeVariant =
    props.statusTo === "toPositive"
      ? "hover:bg-green-100 hover:text-green-800 hover:border-green-800"
      : "hover:bg-red-100 hover:text-red-800 hover:border-red-800";
  return (
    <GenericButton
      {...props}
      buttonClassName={cn(
        "w-24 border text-foreground bg-gray-100",
        classeVariant,
        props.buttonClassName
      )}
    />
  );
};
