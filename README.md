# NestJS Hexagonal Architecture Example

![Hexagonal Architecture](https://img.shields.io/badge/Architecture-Hexagonal-green?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-4.5+-blue?style=for-the-badge)
![NestJS](https://img.shields.io/badge/NestJS-11-red?style=for-the-badge)

A comprehensive example of implementing **Hexagonal Architecture** (also known as Ports and Adapters) with NestJS and TypeScript, demonstrating clean architecture principles, domain-driven design, and modern software development practices.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture Explanation](#architecture-explanation)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Getting Started](#getting-started)
- [Usage Examples](#usage-examples)
- [Hexagonal Architecture Benefits](#hexagonal-architecture-benefits)
- [API Documentation](#api-documentation)

## 🎯 Overview

This project demonstrates a **User Management System** built using **Hexagonal Architecture** principles. It showcases how to implement a clean, maintainable, and testable architecture where business logic is isolated from external concerns like databases, HTTP controllers, and other frameworks.

The implementation focuses on a User bounded context with complete CRUD operations, demonstrating:

- Domain-driven design principles
- Dependency inversion
- Clean separation of concerns
- Testable architecture
- Framework independence

## 🏗️ Architecture Explanation

### What is Hexagonal Architecture?

Hexagonal Architecture, introduced by Alistair Cockburn, is an architectural pattern that aims to create loosely coupled application components that can be easily tested and maintained. The core principle is to **isolate the domain logic** (core business rules) from external concerns.

### Core Components

#### 1. **Domain Layer** (Core/Business Logic)

- **Entities**: Core business objects with behavior
- **Value Objects**: Immutable objects that represent domain concepts
- **Domain Services**: Complex business logic that doesn't belong to a single entity

#### 2. **Application Layer** (Use Cases)

- **Use Cases**: Application-specific business rules and workflows
- **Ports**: Interfaces that define contracts for external services
- **DTOs**: Data Transfer Objects for input/output

#### 3. **Infrastructure Layer** (Adapters)

- **Adapters**: Concrete implementations of ports
- **External Services**: Databases, APIs, message queues, etc.

#### 4. **Presentation Layer**

- **Controllers**: Entry points for external requests
- **DTOs**: Request/Response objects for API communication

### Dependency Flow

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│           (Controllers)             │
└─────────────────┬───────────────────┘
                  │ depends on
                  ▼
┌─────────────────────────────────────┐
│          Application Layer          │
│            (Use Cases)              │
└─────────────────┬───────────────────┘
                  │ depends on
                  ▼
┌─────────────────────────────────────┐
│            Domain Layer             │
│      (Entities & Value Objects)     │
└─────────────────────────────────────┘
                  ▲ depends on
┌─────────────────┴───────────────────┐
│         Infrastructure Layer        │
│             (Adapters)              │
└─────────────────────────────────────┘
```

## 📁 Project Structure

```
src/
├── main.ts                         # Application bootstrap
├── app.module.ts                   # Root application module
└── user/                          # User bounded context
    ├── application/               # Application layer
    │   ├── errors/                # Error handling
    │   │   └── user-application.error.ts # Error translation system
    │   ├── ports/                 # Interfaces (Ports)
    │   │   └── user.repository.ts # Repository interface
    │   └── use-cases/             # Business use cases
    │       ├── create-user.use-case.ts
    │       ├── update-user.use-case.ts
    │       ├── get-user.use-case.ts
    │       ├── list-user.use-case.ts
    │       └── delete-user.use-case.ts
    ├── domain/                    # Domain layer (Core)
    │   ├── entities/              # Domain entities
    │   │   └── user.entity.ts     # User entity with business logic
    │   ├── errors/                # Domain errors
    │   │   └── domain.error.ts    # Error hierarchy
    │   └── value-objects/         # Value objects
    │       ├── email.vo.ts        # Email validation
    │       └── user-id.vo.ts      # User ID generation
    ├── infrastructure/            # Infrastructure layer
    │   └── adapters/              # External implementations
    │       └── in-memory-user.repository.ts # Repository implementation
    └── presentation/              # Presentation layer
        ├── errors/                # Exception handling
        │   └── user-exception.filter.ts # HTTP exception filter
        └── controllers/           # HTTP controllers
            └── user.controller.ts # REST API endpoints
```

## ✨ Key Features

### 🏛️ **Hexagonal Architecture Implementation**

- **Clean separation** between domain, application, and infrastructure
- **Dependency inversion** principle applied throughout
- **Framework agnostic** domain logic

### 🎯 **Domain-Driven Design**

- **Rich domain model** with business logic in entities
- **Value objects** for validation and encapsulation
- **Bounded context** for the User domain

### 🔧 **Use Case Pattern**

- **Application services** orchestrating business workflows
- **Single responsibility** for each use case
- **Transaction boundaries** clearly defined

### ⚠️ **Comprehensive Error Handling**

- **Domain-driven error hierarchy** with structured error classes
- **Error translation system** for HTTP-appropriate responses
- **Exception filtering** for consistent error handling across the API
- **Structured error responses** with status codes, messages, and detailed context

### 📱 **RESTful API**

- Complete CRUD operations
- Proper HTTP status codes
- Input validation and error handling

### 💾 **Flexible Persistence**

- **In-memory repository** implementation included
- **Easy to swap** with database implementations
- **Repository pattern** for data access abstraction

### 🧪 **Testable Architecture**

- **Mockable dependencies** through interfaces
- **Unit testing** friendly design
- **Integration testing** support

## ⚠️ Error Handling Architecture

### Domain Error Hierarchy

The implementation follows a structured error hierarchy that promotes consistent error handling:

```typescript
// Base domain error class
export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message)
    this.name = this.constructor.name
  }
}

// Specialized error types
export class ValidationError extends DomainError
export class BusinessRuleError extends DomainError
export class DuplicateEmailError extends BusinessRuleError
export class InvalidEmailError extends ValidationError
export class InvalidNameError extends ValidationError
```

### Error Translation System

The `UserErrorTranslator` class provides a centralized system for translating domain errors to HTTP-appropriate responses:

```typescript
export class UserErrorTranslator {
  static translate(error: Error): UserApplicationError {
    if (error instanceof DuplicateEmailError) {
      return {
        message: error.message,
        code: "DUPLICATE_EMAIL",
        statusCode: 409, // Conflict
        details: { email: error.message.split(" ").pop() },
      }
    }

    if (error instanceof ValidationError) {
      if (error.message.includes("email")) {
        return {
          message: "Invalid email format",
          code: "INVALID_EMAIL",
          statusCode: 400, // Bad Request
          details: { field: "email" },
        }
      }
      // ... more translations
    }

    // Generic server error
    return {
      message: "Internal server error",
      code: "INTERNAL_ERROR",
      statusCode: 500, // Internal Server Error
    }
  }
}
```

### Exception Filtering

The `UserExceptionFilter` provides a comprehensive exception handling strategy for the presentation layer:

```typescript
@Catch()
export class UserExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // Handle existing HttpException instances
    if (exception instanceof HttpException) {
      // Standard NestJS error handling
      return
    }

    // Handle domain errors with translation
    let applicationError: UserApplicationError

    if (exception instanceof DomainError) {
      applicationError = UserErrorTranslator.translate(exception)
    } else if (exception instanceof Error) {
      // Handle generic errors as internal server errors
      applicationError = UserErrorTranslator.translate(exception)
    } else {
      // Handle unknown errors gracefully
      applicationError = {
        message: "An unexpected error occurred",
        code: "UNKNOWN_ERROR",
        statusCode: 500,
      }
    }

    // Return structured error response
    response.status(applicationError.statusCode).json({
      statusCode: applicationError.statusCode,
      timestamp: new Date().toISOString(),
      message: applicationError.message,
      error: applicationError.code,
      ...(applicationError.details && { details: applicationError.details }),
    })
  }
}
```

### Error Response Format

All error responses follow a consistent structure:

```json
{
  "statusCode": 400,
  "timestamp": "2025-11-04T09:25:51.351Z",
  "message": "Invalid email format",
  "error": "INVALID_EMAIL",
  "details": { "field": "email" }
}
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **pnpm** (recommended) or npm/yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd nestjs-hexagonal-example
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Start the development server**

```bash
pnpm run start:dev
```

4. **Access the application**
   The API will be available at `http://localhost:3000`

### Available Scripts

```bash
# Development
pnpm run start          # Start the application
pnpm run start:dev      # Start in watch mode
pnpm run start:debug    # Start in debug mode

# Building
pnpm run build          # Build the application
pnpm run start:prod     # Start production build

# Testing
pnpm run test           # Run unit tests
pnpm run test:watch     # Run tests in watch mode
pnpm run test:cov       # Generate coverage report
pnpm run test:e2e       # Run end-to-end tests

# Code Quality
pnpm run lint           # Run ESLint
pnpm run format         # Format code with Prettier
```

## 📚 Usage Examples

### API Endpoints

#### Create User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com"
  }'
```

**Response:**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "createdAt": "2025-11-04T08:55:18.000Z",
  "updatedAt": "2025-11-04T08:55:18.000Z",
  "accountAge": 0
}
```

#### Get User by ID

```bash
curl -X GET http://localhost:3000/users/{user-id}
```

#### List All Users

```bash
curl -X GET http://localhost:3000/users
```

#### Update User

```bash
curl -X PATCH http://localhost:3000/users/{user-id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane.doe@example.com"
  }'
```

#### Delete User

```bash
curl -X DELETE http://localhost:3000/users/{user-id}
```

### Example Request/Response Flow

#### 1. **Creating a User**

The process follows hexagonal architecture principles:

1. **Controller** receives HTTP request and validates input
2. **Use Case** orchestrates the business logic
3. **Domain Entity** enforces business rules and validation
4. **Repository Port** defines the interface
5. **Repository Adapter** (InMemory) implements the storage

#### 2. **Business Rules Enforcement**

```typescript
// From user.entity.ts - Domain logic
static create(name: string, email: string): User {
  if (!name || name.trim().length < 2) {
    throw new Error("Name is required and must be at least 2 characters long")
  }

  return new User(
    new UserId(),           // Value Object
    name.trim(),
    new Email(email),       // Value Object with validation
    new Date(),
    new Date(),
  )
}
```

#### 3. **Value Object Validation**

```typescript
// From email.vo.ts - Domain validation
constructor(email: string) {
  if (!this.isValidEmail(email)) {
    throw new Error("Invalid email")
  }
  this.value = email
}

private isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
```

## 🏛️ Hexagonal Architecture Benefits

### 1. **Testability**

```typescript
// Easy to test use cases with mock repositories
describe("CreateUserUseCase", () => {
  it("should create a user successfully", async () => {
    const mockRepository = {
      save: jest.fn(),
      findByEmail: jest.fn().mockResolvedValue(null),
    }

    const useCase = new CreateUserUseCase(mockRepository)
    const user = await useCase.execute({
      name: "John",
      email: "john@example.com",
    })

    expect(user).toBeDefined()
    expect(mockRepository.save).toHaveBeenCalled()
  })
})
```

### 2. **Flexibility**

- **Swap implementations** without changing business logic
- **Multiple database support** through repository pattern
- **Framework independence** in domain layer

### 3. **Maintainability**

- **Clear separation of concerns**
- **Business logic isolated** from infrastructure
- **Easy to understand** and modify

### 4. **Scalability**

- **Modular architecture** supports growth
- **Bounded contexts** enable domain separation
- **Clean boundaries** reduce coupling

### 5. **Framework Agnostic**

```typescript
// Domain layer has no framework dependencies
import { Email } from "../value-objects/email.vo" // Pure TypeScript
import { UserId } from "../value-objects/user-id.vo" // No NestJS imports
```

## 📖 API Documentation

### Base URL

```
http://localhost:3000
```

### Endpoints

| Method | Endpoint      | Description       | Request Body                        | Response       |
| ------ | ------------- | ----------------- | ----------------------------------- | -------------- |
| POST   | `/users`      | Create a new user | `{ name: string, email: string }`   | User object    |
| GET    | `/users/{id}` | Get user by ID    | -                                   | User object    |
| GET    | `/users`      | Get all users     | -                                   | Array of users |
| PATCH  | `/users/{id}` | Update user       | `{ name?: string, email?: string }` | Updated user   |
| DELETE | `/users/{id}` | Delete user       | -                                   | 204 No Content |

### Error Responses

All error responses follow a consistent format with the error handling system:

#### 400 Bad Request (Validation Errors)

```json
{
  "statusCode": 400,
  "timestamp": "2025-11-04T09:25:51.351Z",
  "message": "Invalid email format",
  "error": "INVALID_EMAIL",
  "details": { "field": "email" }
}
```

```json
{
  "statusCode": 400,
  "timestamp": "2025-11-04T09:25:51.351Z",
  "message": "Invalid name: J. Name must be at least 2 characters long",
  "error": "INVALID_NAME",
  "details": { "field": "name" }
}
```

#### 409 Conflict (Business Rule Violations)

```json
{
  "statusCode": 409,
  "timestamp": "2025-11-04T09:25:51.351Z",
  "message": "User with email john@example.com already exists",
  "error": "DUPLICATE_EMAIL",
  "details": { "email": "john@example.com" }
}
```

#### 500 Internal Server Error

```json
{
  "statusCode": 500,
  "timestamp": "2025-11-04T09:25:51.351Z",
  "message": "Internal server error",
  "error": "INTERNAL_ERROR"
}
```

#### Unknown Error Fallback

```json
{
  "statusCode": 500,
  "timestamp": "2025-11-04T09:25:51.351Z",
  "message": "An unexpected error occurred",
  "error": "UNKNOWN_ERROR"
}
```

## 🛠️ Extending the Architecture

### Adding a Database Repository

1. **Create new adapter** implementing `UserRepositoryPort`:

```typescript
@Injectable()
export class PrismaUserRepository implements UserRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(user: User): Promise<User> {
    // Implementation for Prisma database
  }

  async findById(id: string): Promise<User | null> {
    // Implementation for Prisma database
  }
  // ... other methods
}
```

2. **Update module configuration**:

```typescript
@Module({
  controllers: [UserController],
  providers: [
    // ... other providers
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository, // Changed from InMemoryUserRepository
    },
  ],
})
export class UserModule {}
```

### Adding New Use Cases

1. **Define the use case**:

```typescript
@Injectable()
export class DeactivateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(id: string): Promise<User> {
    const user = await this.userRepository.findById(id)
    if (!user) {
      throw new NotFoundException("User not found")
    }

    user.deactivate() // Domain method
    return this.userRepository.save(user)
  }
}
```

2. **Add domain method** to entity:

```typescript
// In user.entity.ts
deactivate(): void {
  this.isActive = false
  this.updatedAt = new Date()
}
```

3. **Add controller endpoint**:

```typescript
@Patch(':id/deactivate')
async deactivateUser(@Param('id') id: string) {
  const user = await this.deactivateUserUseCase.execute(id)
  return this.mapUserToResponse(user)
}
```

---

**Made with ❤️ and clean architecture principles**

_This project serves as a reference implementation for building scalable, maintainable applications using Hexagonal Architecture with NestJS and TypeScript._
