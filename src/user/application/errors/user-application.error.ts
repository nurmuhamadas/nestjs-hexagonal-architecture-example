import {
  BusinessRuleError,
  DuplicateEmailError,
  ValidationError,
} from "../../domain/errors/domain.error"

export interface UserApplicationError {
  message: string
  code: string
  statusCode: number
  details?: Record<string, unknown>
}

export class UserErrorTranslator {
  static translate(error: Error): UserApplicationError {
    if (error instanceof DuplicateEmailError) {
      return {
        message: error.message,
        code: "DUPLICATE_EMAIL",
        statusCode: 409,
        details: { email: error.message.split(" ").pop() },
      }
    }

    if (error instanceof ValidationError) {
      if (error.message.includes("email")) {
        return {
          message: "Invalid email format",
          code: "INVALID_EMAIL",
          statusCode: 400,
          details: { field: "email" },
        }
      }

      if (error.message.includes("name")) {
        return {
          message: error.message,
          code: "INVALID_NAME",
          statusCode: 400,
          details: { field: "name" },
        }
      }

      return {
        message: error.message,
        code: "VALIDATION_ERROR",
        statusCode: 400,
      }
    }

    if (error instanceof BusinessRuleError) {
      return {
        message: error.message,
        code: "BUSINESS_RULE_VIOLATION",
        statusCode: 409,
      }
    }

    // Generic server error
    return {
      message: "Internal server error",
      code: "INTERNAL_ERROR",
      statusCode: 500,
    }
  }
}
