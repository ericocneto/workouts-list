import type { FastifyInstance } from 'fastify'
import { z } from 'zod'

import { RegisterUserUseCase } from '../../application/use-cases/register-user.js'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories/prisma-users-repository.js'

const registerBodySchema = z.object({
  name: z.string().trim().min(2),
  email: z.email(),
  password: z.string().min(6),
})

export async function usersRoutes(app: FastifyInstance): Promise<void> {
  app.post('/users', async (request, reply) => {
    const data = registerBodySchema.parse(request.body)
    const registerUser = new RegisterUserUseCase(new PrismaUsersRepository())
    const { user } = await registerUser.execute(data)

    return reply.status(201).send({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    })
  })
}
