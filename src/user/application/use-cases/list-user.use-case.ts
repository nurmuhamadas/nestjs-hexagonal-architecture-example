import { Inject, Injectable } from "@nestjs/common"

import { User } from "src/user/domain/entities/user.entity"

import { USER_REPOSITORY, UserRepositoryPort } from "../ports/user.repository"

@Injectable()
export class ListUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(): Promise<User[]> {
    return this.userRepository.findAll()
  }
}
