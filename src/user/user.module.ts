import { Module } from "@nestjs/common"

import { USER_REPOSITORY } from "./application/ports/user.repository"
import { CreateUserUseCase } from "./application/use-cases/create-user.use-case"
import { InMemoryUserRepository } from "./infrastructure/adapters/in-memory-user.repository"
import { UserController } from "./presentation/user.controller"

@Module({
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    {
      provide: USER_REPOSITORY,
      useClass: InMemoryUserRepository,
    },
  ],
})
export class UserModule {}
