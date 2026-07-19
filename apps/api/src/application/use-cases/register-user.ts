import { hash } from 'bcryptjs'

import { ResourceAlreadyExistsError } from '../errors/resource-already-exists-error.js'
import type { UsersRepository } from '../repositories/users-repository.js'
import { User } from '../../domain/entities/user.js'

interface RegisterUserRequest {
  name: string
  email: string
  password: string
}

export class RegisterUserUseCase {
  constructor(private readonly usersRepository: UsersRepository) {}

  async execute({ name, email, password }: RegisterUserRequest): Promise<{ user: User }> {
    const normalizedEmail = email.trim().toLowerCase()
    const userWithSameEmail = await this.usersRepository.findByEmail(normalizedEmail)

    if (userWithSameEmail) {
      throw new ResourceAlreadyExistsError('E-mail já está em uso.')
    }

    const user = User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await hash(password, 8),
    })

    await this.usersRepository.create(user)

    return { user }
  }
}
