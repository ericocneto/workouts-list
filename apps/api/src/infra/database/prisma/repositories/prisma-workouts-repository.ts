import type { WorkoutsRepository } from '../../../../application/repositories/workouts-repository.js'
import { Workout } from '../../../../domain/entities/workout.js'
import { prisma } from '../client.js'
import { PrismaWorkoutMapper } from '../mappers/prisma-workout-mapper.js'

const workoutWithExercises = { exercises: true } as const

export class PrismaWorkoutsRepository implements WorkoutsRepository {
  async create(workout: Workout): Promise<Workout> {
    const createdWorkout = await prisma.workout.create({
      data: {
        id: workout.id,
        userId: workout.userId,
        title: workout.title,
        description: workout.description,
        recurrence: workout.recurrence,
        createdAt: workout.createdAt,
        exercises: { create: workout.exercises.map((name) => ({ name })) },
      },
      include: workoutWithExercises,
    })

    return PrismaWorkoutMapper.toDomain(createdWorkout)
  }

  async findById(id: string): Promise<Workout | null> {
    const workout = await prisma.workout.findUnique({
      where: { id },
      include: workoutWithExercises,
    })

    return workout ? PrismaWorkoutMapper.toDomain(workout) : null
  }

  async findManyByUserId(userId: string): Promise<Workout[]> {
    const workouts = await prisma.workout.findMany({
      where: { userId },
      include: workoutWithExercises,
      orderBy: { createdAt: 'desc' },
    })

    return workouts.map(PrismaWorkoutMapper.toDomain)
  }

  async findByUserIdAndTitle(userId: string, title: string): Promise<Workout | null> {
    const workout = await prisma.workout.findUnique({
      where: { userId_title: { userId, title } },
      include: workoutWithExercises,
    })

    return workout ? PrismaWorkoutMapper.toDomain(workout) : null
  }

  async save(workout: Workout): Promise<Workout> {
    const updatedWorkout = await prisma.workout.update({
      where: { id: workout.id },
      data: {
        title: workout.title,
        description: workout.description,
        recurrence: workout.recurrence,
        exercises: {
          deleteMany: {},
          create: workout.exercises.map((name) => ({ name })),
        },
      },
      include: workoutWithExercises,
    })

    return PrismaWorkoutMapper.toDomain(updatedWorkout)
  }

  async delete(id: string): Promise<void> {
    await prisma.workout.delete({ where: { id } })
  }
}
