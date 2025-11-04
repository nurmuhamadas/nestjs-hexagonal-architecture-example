import { Inject, Injectable, NotFoundException } from "@nestjs/common"

import { User } from "src/user/domain/entities/user.entity"

import { USER_REPOSITORY, UserRepositoryPort } from "../ports/user.repository"

export interface UpdateUserDto {
  name?: string
  email?: string
}

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(id: string, user: UpdateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findById(id)
    if (!existingUser) {
      throw new NotFoundException("User not found")
    }

    if (user.name) {
      existingUser.updateName(user.name)
    }
    if (user.email) {
      existingUser.updateEmail(user.email)
    }

    return this.userRepository.save(existingUser)
  }
}
