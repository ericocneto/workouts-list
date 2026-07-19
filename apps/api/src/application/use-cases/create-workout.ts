import { ResourceAlreadyExistsError } from '../errors/resource-already-exists-error.js'
import type { WorkoutsRepository } from '../repositories/workouts-repository.js'
import { Workout } from '../../domain/entities/workout.js'

interface CreateWorkoutRequest {
  userId: string
  title: string
  description?: string
  recurrence: string
  exercises: string[]
}

export class CreateWorkoutUseCase {
  constructor(private readonly workoutsRepository: WorkoutsRepository) {}

  async execute(data: CreateWorkoutRequest): Promise<{ workout: Workout }> {
    const title = data.title.trim()
    const workoutWithSameTitle = await this.workoutsRepository.findByUserIdAndTitle(data.userId, title)

    if (workoutWithSameTitle) {
      throw new ResourceAlreadyExistsError('Já existe um treino com este título.')
    }

    const workout = Workout.create({
      userId: data.userId,
      title,
      description: data.description?.trim() || null,
      recurrence: data.recurrence.trim(),
      exercises: data.exercises.map((exercise) => exercise.trim()),
    })

    await this.workoutsRepository.create(workout)

    return { workout }
  }
}
