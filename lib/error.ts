// Error handling utilities for the Nuaura application

export interface ErrorInfo {
  message: string;
  timestamp: Date;
  code?: string;
  statusCode?: number;
  stack?: string;
}

export enum ErrorCategory {
  NETWORK_ERROR = "NETWORK_ERROR",
  AUTHENTICATION_ERROR = "AUTHENTICATION_ERROR",
  AUTHORIZATION_ERROR = "AUTHORIZATION_ERROR",
  NOT_FOUND_ERROR = "NOT_FOUND_ERROR",
  VALIDATION_ERROR = "VALIDATION_ERROR",
  CONFLICT_ERROR = "CONFLICT_ERROR",
  API_ERROR = "API_ERROR",
  UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

export enum ErrorSeverity {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
}

export interface FormattedError {
  category: ErrorCategory;
  severity: ErrorSeverity;
  userMessage: string;
  technicalMessage: string;
  shouldLog: boolean;
  shouldNotify: boolean;
}

export const createError = (message: string) => {
  return {
    message,
  };
};

export const formatError = (error: Error) => {
  return {
    message: error.message,
  };
};

/**
 * Creates comprehensive error information from any error type
 */
export const createErrorInfo = (error: unknown): ErrorInfo => {
  const timestamp = new Date();

  if (error instanceof Error) {
    return {
      message: error.message,
      timestamp,
      stack: error.stack,
    };
  }

  if (typeof error === "string") {
    return {
      message: error,
      timestamp,
    };
  }

  if (error && typeof error === "object" && "message" in error) {
    return {
      message: String(error.message),
      timestamp,
      code: "code" in error ? String(error.code) : undefined,
      statusCode: "statusCode" in error ? Number(error.statusCode) : undefined,
    };
  }

  return {
    message: "An unknown error occurred",
    timestamp,
  };
};

/**
 * Formats error for user display with categorization and severity
 */
export const formatErrorForUser = (error: unknown): FormattedError | null => {
  if (!error) return null;

  const errorInfo = createErrorInfo(error);
  const message = errorInfo.message.toLowerCase();

  // Network errors
  if (
    message.includes("network") ||
    message.includes("fetch") ||
    message.includes("connection")
  ) {
    return {
      category: ErrorCategory.NETWORK_ERROR,
      severity: ErrorSeverity.HIGH,
      userMessage:
        "Unable to connect to the server. Please check your internet connection and try again.",
      technicalMessage: errorInfo.message,
      shouldLog: true,
      shouldNotify: false,
    };
  }

  // Authentication errors
  if (
    message.includes("unauthorized") ||
    message.includes("authentication") ||
    message.includes("token")
  ) {
    return {
      category: ErrorCategory.AUTHENTICATION_ERROR,
      severity: ErrorSeverity.HIGH,
      userMessage: "Your session has expired. Please log in again.",
      technicalMessage: errorInfo.message,
      shouldLog: true,
      shouldNotify: false,
    };
  }

  // Authorization errors
  if (
    message.includes("forbidden") ||
    message.includes("permission") ||
    message.includes("access denied")
  ) {
    return {
      category: ErrorCategory.AUTHORIZATION_ERROR,
      severity: ErrorSeverity.HIGH,
      userMessage: "You do not have permission to access this resource.",
      technicalMessage: errorInfo.message,
      shouldLog: true,
      shouldNotify: false,
    };
  }

  // Not found errors
  if (message.includes("not found") || message.includes("404")) {
    return {
      category: ErrorCategory.NOT_FOUND_ERROR,
      severity: ErrorSeverity.MEDIUM,
      userMessage: "The requested resource was not found.",
      technicalMessage: errorInfo.message,
      shouldLog: false,
      shouldNotify: false,
    };
  }

  // Validation errors
  if (
    message.includes("validation") ||
    message.includes("invalid") ||
    message.includes("required")
  ) {
    return {
      category: ErrorCategory.VALIDATION_ERROR,
      severity: ErrorSeverity.MEDIUM,
      userMessage: "Please check your input and try again.",
      technicalMessage: errorInfo.message,
      shouldLog: false,
      shouldNotify: false,
    };
  }

  // Conflict errors
  if (
    message.includes("conflict") ||
    message.includes("already exists") ||
    message.includes("duplicate")
  ) {
    return {
      category: ErrorCategory.CONFLICT_ERROR,
      severity: ErrorSeverity.MEDIUM,
      userMessage:
        "A conflict occurred. The resource may already exist or be in use.",
      technicalMessage: errorInfo.message,
      shouldLog: true,
      shouldNotify: false,
    };
  }

  // tRPC errors
  if (
    message.includes("trpc") ||
    message.includes("procedure") ||
    message.includes("endpoint")
  ) {
    return {
      category: ErrorCategory.API_ERROR,
      severity: ErrorSeverity.HIGH,
      userMessage:
        "An API error occurred. Please try again or contact support if the problem persists.",
      technicalMessage: errorInfo.message,
      shouldLog: true,
      shouldNotify: true,
    };
  }

  // Generic error fallback
  return {
    category: ErrorCategory.UNKNOWN_ERROR,
    severity: ErrorSeverity.MEDIUM,
    userMessage: "An unexpected error occurred. Please try again.",
    technicalMessage: errorInfo.message,
    shouldLog: true,
    shouldNotify: true,
  };
};

type SuccessResult<T> = readonly [T, null];
type ErrorResult<E = Error> = readonly [null, E];
type TryCatchResult<T, E = Error> = SuccessResult<T> | ErrorResult<E>;

export async function tryCatch<T, E = Error>(
  promiseFunction: () => Promise<T>
): Promise<TryCatchResult<T, E>> {
  try {
    const data = await promiseFunction();
    return [data, null] as const;
  } catch (error) {
    return [null, error as E] as const;
  }
}
