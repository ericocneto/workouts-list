import fastify from 'fastify'
import fastifyCors from '@fastify/cors'
import fastifyJwt from '@fastify/jwt'
import { Prisma } from '@prisma/client'
import { ZodError } from 'zod'

import { InvalidCredentialsError } from './application/errors/invalid-credentials-error.js'
import { NotAllowedError } from './application/errors/not-allowed-error.js'
import { ResourceAlreadyExistsError } from './application/errors/resource-already-exists-error.js'
import { ResourceNotFoundError } from './application/errors/resource-not-found-error.js'
import { sessionsRoutes } from './http/routes/sessions.js'
import { usersRoutes } from './http/routes/users.js'
import { workoutsRoutes } from './http/routes/workouts.js'

export async function buildApp() {
  const app = fastify({ logger: true })

  await app.register(fastifyCors, {
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
  })

  await app.register(fastifyJwt, {
    secret: process.env.JWT_SECRET ?? 'teste',
  })

  await app.register(usersRoutes)
  await app.register(sessionsRoutes)
  await app.register(workoutsRoutes)

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
      return reply.status(400).send({ message: 'Dados de entrada inválidos.', issues: error.issues })
    }

    if (error instanceof ResourceAlreadyExistsError) {
      return reply.status(409).send({ message: error.message })
    }

    if (error instanceof InvalidCredentialsError) {
      return reply.status(401).send({ message: error.message })
    }

    if (error instanceof NotAllowedError) {
      return reply.status(403).send({ message: error.message })
    }

    if (error instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: error.message })
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return reply.status(409).send({ message: 'Este registro já existe.' })
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'statusCode' in error &&
      error.statusCode === 401
    ) {
      return reply.status(401).send({ message: 'Token inválido ou ausente.' })
    }

    app.log.error(error)
    return reply.status(500).send({ message: 'Erro interno do servidor.' })
  })

  return app
}
