"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useState } from "react";

/**
 * ActionButton Component
 *
 * An enhanced button component that extends the base Button with additional features:
 * - Automatic loading state management
 * - Optional confirmation dialog
 * - Error handling with try/catch
 * - Responsive confirmation modal
 * - Support for both onClick and submit types
 * - Full shadcn Button variant support
 *
 * @example
 * // Basic usage without confirmation
 * <ActionButton onClick={handleAction}>
 *   Execute Action
 * </ActionButton>
 *
 * @example
 * // With confirmation dialog and variant
 * <ActionButton
 *   onClick={handleDelete}
 *   showConfirmation={true}
 *   confirmMessage="Are you sure you want to delete this item?"
 *   variant="destructive"
 * >
 *   Delete Item
 * </ActionButton>
 *
 * @example
 * // Submit button for forms with confirmation and variant
 * <ActionButton
 *   type="submit"
 *   showConfirmation={true}
 *   confirmMessage="Are you sure you want to submit this form?"
 *   variant="default"
 * >
 *   Submit Form
 * </ActionButton>
 *
 * @example
 * // Secondary variant for less important actions
 * <ActionButton
 *   onClick={handleSecondary}
 *   variant="secondary"
 * >
 *   Secondary Action
 * </ActionButton>
 *
 * @example
 * // Outline variant for subtle actions
 * <ActionButton
 *   onClick={handleOutline}
 *   variant="outline"
 * >
 *   Outline Action
 * </ActionButton>
 *
 * @example
 * // Ghost variant for minimal styling
 * <ActionButton
 *   onClick={handleGhost}
 *   variant="ghost"
 * >
 *   Ghost Action
 * </ActionButton>
 *
 * @example
 * // Link variant for navigation-like actions
 * <ActionButton
 *   onClick={handleLink}
 *   variant="link"
 * >
 *   Link Action
 * </ActionButton>
 */
export default function ActionButton({
  children,
  onClick,
  type = "button",
  className,
  confirmMessage = "Are you sure?",
  showConfirmation = false,
  variant = "default",
  ...props
}: {
  /** The content to display inside the button */
  children: React.ReactNode;
  /** The function to execute when the button is clicked or confirmed (for type="button") */
  onClick?: () => void;
  /** Button type - "button" for onClick, "submit" for form submission */
  type?: "button" | "submit";
  /** Custom class name for the button */
  className?: string;
  /** Custom message to display in the confirmation dialog */
  confirmMessage?: string;
  /** Whether to show a confirmation dialog before executing the action */
  showConfirmation?: boolean;
  /** Button variant from shadcn Button component */
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type">) {
  const [isLoading, setIsLoading] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  /**
   * Handles the initial button click
   * If confirmation is required, shows the dialog
   * Otherwise, executes the action directly
   */
  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (type === "submit") {
      // For submit buttons, let the form handle the submission
      if (showConfirmation) {
        e.preventDefault();
        setShowDialog(true);
      }
      // If no confirmation needed, let the form submit normally
      return;
    }

    // For regular buttons with onClick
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
      // For submit buttons, trigger form submission
      const form = document.querySelector("form");
      if (form) {
        form.requestSubmit();
      }
    } else {
      // For regular buttons, execute the onClick function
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
      <Button
        type={type}
        onClick={handleClick}
        disabled={isLoading}
        variant={variant}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Button>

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
