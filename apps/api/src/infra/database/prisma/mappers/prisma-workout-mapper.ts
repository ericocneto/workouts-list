import type { Prisma } from '@prisma/client'

import { UniqueEntityId } from '../../../../domain/core/unique-entity-id.js'
import { Workout } from '../../../../domain/entities/workout.js'

type PrismaWorkoutWithExercises = Prisma.WorkoutGetPayload<{ include: { exercises: true } }>

export class PrismaWorkoutMapper {
  static toDomain(raw: PrismaWorkoutWithExercises): Workout {
    return Workout.create(
      {
        userId: raw.userId,
        title: raw.title,
        description: raw.description,
        recurrence: raw.recurrence,
        exercises: raw.exercises.map((exercise) => exercise.name),
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityId(raw.id),
    )
  }
}
