import type { User as PrismaUser } from '@prisma/client'

import { UniqueEntityId } from '../../../../domain/core/unique-entity-id.js'
import { User } from '../../../../domain/entities/user.js'

export class PrismaUserMapper {
  static toDomain(raw: PrismaUser): User {
    return User.create(
      {
        name: raw.name,
        email: raw.email,
        passwordHash: raw.passwordHash,
        createdAt: raw.createdAt,
      },
      new UniqueEntityId(raw.id),
    )
  }
}
