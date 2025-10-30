import { NextFunction } from "express";

export class CustomError extends Error {
  public statusCode: number;
  public errorCode?: string; // Optional error code for categorizing errors
  public details?: any; // Optional additional error details
  public stackTrace?: string; // Optional stack trace information

  constructor (statusCode: number = 500, message: string = "Internal Server Error", errorCode?: string, details?: any, stackTrace?: string) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;

    // Capture the stack trace, excluding the constructor call from it
    if (stackTrace) {
      this.stackTrace = stackTrace;
    } else {
      Error.captureStackTrace(this, this.constructor);
      this.stackTrace = this.stack;
    }

    this.name = this.constructor.name;
  }
}

// Function to create a new CustomError instance
export const errorHandler = (
  statusCode: number = 500,
  message: string = "Internal Server Error",
  errorCode?: string,
  details?: any,
  stackTrace?: string
): CustomError => {
  return new CustomError(statusCode, message, errorCode, details, stackTrace);
};

export const catchError = (
  next: NextFunction,
  error: unknown,
  fallbackMessage: string
) => {
  if (error instanceof CustomError) {
    return next(error);
  }

  if (error instanceof Error) {
    return next(errorHandler(500, error.message || fallbackMessage)); // generic Error
  }

  return next(errorHandler(500, fallbackMessage)); // unknown type
};

export function isMongoDuplicateError(
  error: unknown
): error is { code: number } {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as any).code === 11000
  );
}
