import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseFilters,
} from "@nestjs/common"

import {
  CreateUserDto,
  CreateUserUseCase,
} from "../application/use-cases/create-user.use-case"
import { DeleteUserUseCase } from "../application/use-cases/delete-user.use-case"
import { GetUserUseCase } from "../application/use-cases/get-user.use-case"
import { ListUserUseCase } from "../application/use-cases/list-user.use-case"
import {
  UpdateUserDto,
  UpdateUserUseCase,
} from "../application/use-cases/update-user.use-case"
import { User } from "../domain/entities/user.entity"

import { UserExceptionFilter } from "./errors/user-exception.filter"

@Controller("users")
@UseFilters(UserExceptionFilter)
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly listUserUseCase: ListUserUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post()
  async createUser(@Body() request: CreateUserDto) {
    const user = await this.createUserUseCase.execute(request)

    return this.mapUserToResponse(user)
  }

  @Get(":id")
  async getUser(@Param("id") id: string) {
    const user = await this.getUserUseCase.execute(id)
    return this.mapUserToResponse(user)
  }

  @Get()
  async listUsers() {
    const users = await this.listUserUseCase.execute()
    return users.map((user) => this.mapUserToResponse(user))
  }

  @Patch(":id")
  async updateUser(@Param("id") id: string, @Body() user: UpdateUserDto) {
    const updatedUser = await this.updateUserUseCase.execute(id, user)
    return this.mapUserToResponse(updatedUser)
  }

  @Delete(":id")
  async deleteUser(@Param("id") id: string) {
    await this.deleteUserUseCase.execute(id)
  }

  private mapUserToResponse(user: User) {
    return {
      id: user.getId().getValue(),
      name: user.getName(),
      email: user.getEmail().getValue(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
      accountAge: user.getAccountAge(),
    }
  }
}
