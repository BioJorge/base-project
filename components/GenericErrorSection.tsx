import React, { ReactNode, useState } from "react";
import { AlertCircle, Copy, Check } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  formatErrorForUser,
  createErrorInfo,
  ErrorCategory,
} from "@/lib/error";

function formatErrorDisplay(error: string): ReactNode {
  const lines = error.split("\n");
  return (
    <div className="flex flex-col gap-2 max-h-[30dvh] overflow-y-auto border-2 border-red-100 p-2">
      {lines.map((line, index) => (
        <pre key={index} className="text-xs text-muted-foreground">
          {line}
        </pre>
      ))}
    </div>
  );
}

/**
 * GenericErrorSection
 * Displays an error message with icon and retry option
 * Supports both legacy errorMessage prop and new error handling system
 *
 * @param {{ onRetry?: () => void }} props
 */
export default function GenericErrorSection({
  onRetry,
  errorTitle,
  errorMessage,
  sectionClassName,
  cardClassName,
  error,
}: {
  onRetry?: () => void;
  errorTitle?: string;
  errorMessage?: string;
  sectionClassName?: string;
  cardClassName?: string;
  error?: unknown; // Changed to unknown to accept any error type
}) {
  const [copied, setCopied] = useState(false);

  // Process error using our error handling system
  const processedError = error ? createErrorInfo(error) : null;
  const formattedError = error ? formatErrorForUser(error) : null;

  // Determine what to display
  const displayTitle =
    errorTitle ||
    (formattedError
      ? getErrorTitle(formattedError.category)
      : "Error loading data");

  const displayMessage =
    errorMessage ||
    (formattedError
      ? formattedError.userMessage
      : "There was an error loading the data. Please try again");

  const technicalMessage = formattedError
    ? formattedError.technicalMessage
    : errorMessage;

  const handleCopyError = async () => {
    const errorText = technicalMessage || displayMessage;
    try {
      await navigator.clipboard.writeText(errorText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy error:", err);
    }
  };

  // Get appropriate error title based on category
  function getErrorTitle(category: ErrorCategory): string {
    switch (category) {
      case ErrorCategory.AUTHENTICATION_ERROR:
        return "Authentication Required";
      case ErrorCategory.AUTHORIZATION_ERROR:
        return "Access Denied";
      case ErrorCategory.NOT_FOUND_ERROR:
        return "Resource Not Found";
      case ErrorCategory.VALIDATION_ERROR:
        return "Invalid Data";
      case ErrorCategory.NETWORK_ERROR:
        return "Connection Error";
      case ErrorCategory.CONFLICT_ERROR:
        return "Conflict Error";
      // PRISMA_ERROR removed - database errors come through tRPC
      case ErrorCategory.API_ERROR:
        return "API Error";
      default:
        return "Error loading data";
    }
  }
  return (
    <section
      className={cn(
        "flex w-full h-full items-center justify-center ",
        sectionClassName
      )}
    >
      <Card
        className={cn("shadow-sm m-2 py-0 w-fit max-w-7/12", cardClassName)}
      >
        <CardHeader
          className={cn(
            "flex items-center space-x-3 p-4",
            formattedError?.severity === "CRITICAL" && "bg-red-100",
            formattedError?.severity === "HIGH" && "bg-red-50",
            formattedError?.severity === "MEDIUM" && "bg-orange-50",
            formattedError?.severity === "LOW" && "bg-yellow-50",
            !formattedError && "bg-red-50"
          )}
        >
          <AlertCircle
            className={cn(
              "h-6 w-6",
              formattedError?.severity === "CRITICAL" && "text-red-700",
              formattedError?.severity === "HIGH" && "text-red-600",
              formattedError?.severity === "MEDIUM" && "text-orange-600",
              formattedError?.severity === "LOW" && "text-yellow-600",
              !formattedError && "text-red-600"
            )}
          />
          <div className="flex flex-col">
            <CardTitle
              className={cn(
                "text-lg font-semibold",
                formattedError?.severity === "CRITICAL" && "text-red-800",
                formattedError?.severity === "HIGH" && "text-red-700",
                formattedError?.severity === "MEDIUM" && "text-orange-700",
                formattedError?.severity === "LOW" && "text-yellow-700",
                !formattedError && "text-red-700"
              )}
            >
              {displayTitle}
            </CardTitle>
            {formattedError && (
              <span className="text-xs text-gray-500 mt-1">
                {formattedError.category} • {formattedError.severity} severity
              </span>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-4">
          <CardTitle className="text-red-700 font-semibold">
            {formattedError?.shouldNotify
              ? "The following error occurred, please report this to the administrator:"
              : "The following error occurred:"}
          </CardTitle>
          <span className="text-sm font-medium text-gray-700">
            Error Details:
          </span>
          <CardDescription className="text-gray-600 break-words whitespace-pre-wrap">
            {formatErrorDisplay(displayMessage)}
          </CardDescription>

          {/* Show technical details if available and different from user message */}
          {technicalMessage && technicalMessage !== displayMessage && (
            <div className="mt-4">
              <span className="text-sm font-medium text-gray-700">
                Technical Details:
              </span>
              <CardDescription className="text-gray-500 break-words whitespace-pre-wrap text-xs">
                {formatErrorDisplay(technicalMessage)}
              </CardDescription>
            </div>
          )}
          {/* Error metadata */}
          {processedError && (
            <div className="bg-gray-50 p-3 rounded-md text-xs text-gray-600">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="font-medium">Timestamp:</span>{" "}
                  {processedError.timestamp.toLocaleString()}
                </div>
                {processedError.code && (
                  <div>
                    <span className="font-medium">Error Code:</span>{" "}
                    {processedError.code}
                  </div>
                )}
                {processedError.statusCode && (
                  <div>
                    <span className="font-medium">Status Code:</span>{" "}
                    {processedError.statusCode}
                  </div>
                )}
                <div>
                  <span className="font-medium">Should Log:</span>{" "}
                  {formattedError?.shouldLog ? "Yes" : "No"}
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              {onRetry && (
                <Button onClick={onRetry} className="">
                  Try again
                </Button>
              )}
              {formattedError?.category === "NETWORK_ERROR" && (
                <Button
                  variant="outline"
                  onClick={onRetry}
                  className="text-blue-600 border-blue-600 hover:bg-blue-50"
                >
                  Retry Connection
                </Button>
              )}
            </div>

            <Button variant="outline" size="sm" onClick={handleCopyError}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-1" />
                  Copy Error
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
