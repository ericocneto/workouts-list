import type { FastifyInstance } from 'fastify'
import { z } from 'zod'

import { AuthenticateUserUseCase } from '../../application/use-cases/authenticate-user.js'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories/prisma-users-repository.js'

const authenticateBodySchema = z.object({
  email: z.email(),
  password: z.string().min(1),
})

export async function sessionsRoutes(app: FastifyInstance): Promise<void> {
  app.post('/sessions', async (request, reply) => {
    const data = authenticateBodySchema.parse(request.body)
    const authenticateUser = new AuthenticateUserUseCase(new PrismaUsersRepository())
    const { user } = await authenticateUser.execute(data)

    const token = await reply.jwtSign({ sub: user.id }, { expiresIn: '7d' })

    return reply.status(200).send({ token })
  })
}
