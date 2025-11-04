export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message)
    this.name = this.constructor.name
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) {
    super(message)
  }
}

export class BusinessRuleError extends DomainError {
  constructor(message: string) {
    super(message)
  }
}

export class DuplicateEmailError extends BusinessRuleError {
  constructor(email: string) {
    super(`User with email ${email} already exists`)
  }
}

export class InvalidEmailError extends ValidationError {
  constructor(email: string) {
    super(`Invalid email format: ${email}`)
  }
}

export class InvalidNameError extends ValidationError {
  constructor(name: string) {
    super(`Invalid name: ${name}. Name must be at least 2 characters long`)
  }
}
