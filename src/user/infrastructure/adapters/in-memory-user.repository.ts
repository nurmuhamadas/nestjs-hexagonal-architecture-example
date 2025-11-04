import { Injectable } from "@nestjs/common"

import { UserRepositoryPort } from "src/user/application/ports/user.repository"
import { User } from "src/user/domain/entities/user.entity"

@Injectable()
export class InMemoryUserRepository implements UserRepositoryPort {
  private readonly users: Map<string, User> = new Map()

  async save(user: User): Promise<User> {
    this.users.set(user.getId().getValue(), user)
    return user
  }

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null
  }

  async findByEmail(email: string): Promise<User | null> {
    return (
      [...this.users.values()].find(
        (user) => user.getEmail().getValue() === email,
      ) || null
    )
  }

  async findAll(): Promise<User[]> {
    return [...this.users.values()]
  }

  async delete(id: string): Promise<void> {
    this.users.delete(id)
  }
}
