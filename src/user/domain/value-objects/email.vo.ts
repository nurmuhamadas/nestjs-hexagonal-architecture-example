import { InvalidEmailError } from "../errors/domain.error"

export class Email {
  private readonly value: string

  constructor(email: string) {
    if (!this.isValidEmail(email)) {
      throw new InvalidEmailError(email)
    }
    this.value = email
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  getValue(): string {
    return this.value
  }

  equals(other: Email): boolean {
    return this.value === other.getValue()
  }
}
