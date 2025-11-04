import { Inject, Injectable } from "@nestjs/common"

import { User } from "src/user/domain/entities/user.entity"

import { USER_REPOSITORY, UserRepositoryPort } from "../ports/user.repository"

export interface CreateUserDto {
  name: string
  email: string
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(user: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(user.email)
    if (existingUser) {
      throw new Error("User already exists")
    }

    return this.userRepository.save(User.create(user.name, user.email))
  }
}
