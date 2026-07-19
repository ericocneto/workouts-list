import { compare } from 'bcryptjs'

import { InvalidCredentialsError } from '../errors/invalid-credentials-error.js'
import type { UsersRepository } from '../repositories/users-repository.js'
import { User } from '../../domain/entities/user.js'

interface AuthenticateUserRequest {
  email: string
  password: string
}

export class AuthenticateUserUseCase {
  constructor(private readonly usersRepository: UsersRepository) {}

  async execute({ email, password }: AuthenticateUserRequest): Promise<{ user: User }> {
    const user = await this.usersRepository.findByEmail(email.trim().toLowerCase())

    if (!user || !(await compare(password, user.passwordHash))) {
      throw new InvalidCredentialsError('E-mail ou senha inválidos.')
    }

    return { user }
  }
}
