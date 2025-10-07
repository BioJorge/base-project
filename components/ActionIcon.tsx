"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { useState } from "react";

/**
 * ActionIcon Component
 *
 * An enhanced icon component that provides additional features:
 * - Automatic loading state management
 * - Optional confirmation dialog
 * - Error handling with try/catch
 * - Responsive confirmation modal
 * - Support for both onClick and submit types
 * - Full Lucide icon support with customizable styling
 *
 * @example
 * // Basic usage without confirmation
 * <ActionIcon icon={Trash2} onClick={handleDelete} />
 *
 * @example
 * // With confirmation dialog and custom styling
 * <ActionIcon
 *   icon={Trash2}
 *   onClick={handleDelete}
 *   showConfirmation={true}
 *   confirmMessage="Are you sure you want to delete this item?"
 *   className="text-red-500 hover:text-red-700"
 * />
 *
 * @example
 * // With custom size and color
 * <ActionIcon
 *   icon={Edit}
 *   onClick={handleEdit}
 *   size={20}
 *   className="text-blue-500 hover:text-blue-700"
 * />
 *
 * @example
 * // With loading state indication
 * <ActionIcon
 *   icon={Save}
 *   onClick={handleSave}
 *   showConfirmation={true}
 *   confirmMessage="Save changes?"
 *   className="text-green-500 hover:text-green-700"
 * />
 */
export default function ActionIcon({
  icon: Icon,
  onClick,
  type = "button",
  className,
  confirmMessage = "Are you sure?",
  showConfirmation = false,
  size = 16,
  ...props
}: {
  /** The Lucide icon component to display */
  icon: LucideIcon;
  /** The function to execute when the icon is clicked or confirmed (for type="button") */
  onClick?: () => void;
  /** Icon type - "button" for onClick, "submit" for form submission */
  type?: "button" | "submit";
  /** Custom class name for the icon */
  className?: string;
  /** Custom message to display in the confirmation dialog */
  confirmMessage?: string;
  /** Whether to show a confirmation dialog before executing the action */
  showConfirmation?: boolean;
  /** Size of the icon in pixels */
  size?: number;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "onClick" | "type">) {
  const [isLoading, setIsLoading] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  /**
   * Handles the initial icon click
   * If confirmation is required, shows the dialog
   * Otherwise, executes the action directly
   */
  const handleClick = async (e: React.MouseEvent<HTMLDivElement>) => {
    if (type === "submit") {
      // For submit icons, let the form handle the submission
      if (showConfirmation) {
        e.preventDefault();
        setShowDialog(true);
      }
      // If no confirmation needed, let the form submit normally
      return;
    }

    // For regular icons with onClick
    if (showConfirmation) {
      e.preventDefault();
      setShowDialog(true);
    } else {
      await executeAction();
    }
  };

  /**
   * Executes the action with loading state management
   * Includes error handling to prevent loading state from getting stuck
   */
  const executeAction = async () => {
    if (!onClick) return;

    setIsLoading(true);
    try {
      await onClick();
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles confirmation from the dialog
   * Closes the dialog and executes the action or submits the form
   */
  const handleConfirm = async () => {
    setShowDialog(false);

    if (type === "submit") {
      // For submit icons, trigger form submission
      const form = document.querySelector("form");
      if (form) {
        form.requestSubmit();
      }
    } else {
      // For regular icons, execute the onClick function
      await executeAction();
    }
  };

  /**
   * Handles cancellation from the dialog
   * Simply closes the dialog without executing the action
   */
  const handleCancel = () => {
    setShowDialog(false);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className={cn(
          "cursor-pointer transition-colors duration-200 inline-flex items-center justify-center",
          isLoading && "opacity-50 pointer-events-none",
          className
        )}
        {...props}
      >
        <Icon size={size} />
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirmation</DialogTitle>
            <DialogDescription>{confirmMessage}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              No
            </Button>
            <Button onClick={handleConfirm} disabled={isLoading}>
              Yes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
