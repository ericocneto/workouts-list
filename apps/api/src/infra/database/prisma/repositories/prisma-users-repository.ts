import type { UsersRepository } from '../../../../application/repositories/users-repository.js'
import { User } from '../../../../domain/entities/user.js'
import { prisma } from '../client.js'
import { PrismaUserMapper } from '../mappers/prisma-user-mapper.js'

export class PrismaUsersRepository implements UsersRepository {
  async create(user: User): Promise<User> {
    const createdUser = await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash,
        createdAt: user.createdAt,
      },
    })

    return PrismaUserMapper.toDomain(createdUser)
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { email } })
    return user ? PrismaUserMapper.toDomain(user) : null
  }
}
