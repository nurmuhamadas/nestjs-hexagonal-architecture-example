import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from "@nestjs/common"

import { Response } from "express"

import {
  UserApplicationError,
  UserErrorTranslator,
} from "../../application/errors/user-application.error"
import { DomainError } from "../../domain/errors/domain.error"

@Catch()
export class UserExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()

    // If it's already an HttpException, handle it normally
    if (exception instanceof HttpException) {
      const status = exception.getStatus()
      const exceptionResponse = exception.getResponse()

      response.status(status).json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        ...(typeof exceptionResponse === "object"
          ? exceptionResponse
          : { message: exceptionResponse }),
      })
      return
    }

    // Handle domain-specific errors
    let applicationError: UserApplicationError

    if (exception instanceof DomainError) {
      applicationError = UserErrorTranslator.translate(exception)
    } else if (exception instanceof Error) {
      // Handle generic errors as internal server errors
      applicationError = UserErrorTranslator.translate(exception)
    } else {
      // Handle unknown errors
      applicationError = {
        message: "An unexpected error occurred",
        code: "UNKNOWN_ERROR",
        statusCode: 500,
      }
    }

    response.status(applicationError.statusCode).json({
      statusCode: applicationError.statusCode,
      timestamp: new Date().toISOString(),
      message: applicationError.message,
      error: applicationError.code,
      ...(applicationError.details && { details: applicationError.details }),
    })
  }
}
