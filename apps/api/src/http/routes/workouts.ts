import type { FastifyInstance, FastifyRequest } from 'fastify'
import { z } from 'zod'

import { CreateWorkoutUseCase } from '../../application/use-cases/create-workout.js'
import { DeleteWorkoutUseCase } from '../../application/use-cases/delete-workout.js'
import { ListWorkoutsUseCase } from '../../application/use-cases/list-workouts.js'
import { UpdateWorkoutUseCase } from '../../application/use-cases/update-workout.js'
import { PrismaWorkoutsRepository } from '../../infra/database/prisma/repositories/prisma-workouts-repository.js'
import { workoutPresenter } from '../serializers/workout-presenter.js'

const workoutBodySchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().max(2_000).optional(),
  recurrence: z.string().trim().min(1),
  exercises: z.array(z.string().trim().min(1)).default([]),
})

const updateWorkoutBodySchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    description: z.string().trim().max(2_000).nullable().optional(),
    recurrence: z.string().trim().min(1).optional(),
    exercises: z.array(z.string().trim().min(1)).optional(),
  })
  .refine((body) => Object.values(body).some((value) => value !== undefined), {
    message: 'Informe ao menos um campo para atualizar.',
  })

const workoutParamsSchema = z.object({ workoutId: z.string().uuid() })

export async function workoutsRoutes(app: FastifyInstance): Promise<void> {
  const authenticate = async (request: FastifyRequest) => {
    await request.jwtVerify()
  }

  app.get('/workouts', { onRequest: authenticate }, async (request) => {
    const listWorkouts = new ListWorkoutsUseCase(new PrismaWorkoutsRepository())
    const { workouts } = await listWorkouts.execute(request.user.sub)

    return { workouts: workouts.map(workoutPresenter) }
  })

  app.post('/workouts', { onRequest: authenticate }, async (request, reply) => {
    const data = workoutBodySchema.parse(request.body)
    const createWorkout = new CreateWorkoutUseCase(new PrismaWorkoutsRepository())
    const { workout } = await createWorkout.execute({ userId: request.user.sub, ...data })

    return reply.status(201).send({ workout: workoutPresenter(workout) })
  })

  app.put('/workouts/:workoutId', { onRequest: authenticate }, async (request) => {
    const { workoutId } = workoutParamsSchema.parse(request.params)
    const data = updateWorkoutBodySchema.parse(request.body)
    const updateWorkout = new UpdateWorkoutUseCase(new PrismaWorkoutsRepository())
    const { workout } = await updateWorkout.execute({ userId: request.user.sub, workoutId, ...data })

    return { workout: workoutPresenter(workout) }
  })

  app.delete('/workouts/:workoutId', { onRequest: authenticate }, async (request, reply) => {
    const { workoutId } = workoutParamsSchema.parse(request.params)
    const deleteWorkout = new DeleteWorkoutUseCase(new PrismaWorkoutsRepository())
    await deleteWorkout.execute(request.user.sub, workoutId)

    return reply.status(204).send()
  })
}
