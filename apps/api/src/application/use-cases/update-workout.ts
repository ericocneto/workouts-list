import { NotAllowedError } from '../errors/not-allowed-error.js'
import { ResourceAlreadyExistsError } from '../errors/resource-already-exists-error.js'
import { ResourceNotFoundError } from '../errors/resource-not-found-error.js'
import type { WorkoutsRepository } from '../repositories/workouts-repository.js'
import { Workout } from '../../domain/entities/workout.js'

interface UpdateWorkoutRequest {
  userId: string
  workoutId: string
  title?: string
  description?: string | null
  recurrence?: string
  exercises?: string[]
}

export class UpdateWorkoutUseCase {
  constructor(private readonly workoutsRepository: WorkoutsRepository) {}

  async execute({ userId, workoutId, ...data }: UpdateWorkoutRequest): Promise<{ workout: Workout }> {
    const workout = await this.workoutsRepository.findById(workoutId)

    if (!workout) throw new ResourceNotFoundError('Treino não encontrado.')
    if (workout.userId !== userId) throw new NotAllowedError('Ação não permitida.')

    const title = data.title?.trim()
    if (title && title !== workout.title) {
      const workoutWithSameTitle = await this.workoutsRepository.findByUserIdAndTitle(userId, title)
      if (workoutWithSameTitle) {
        throw new ResourceAlreadyExistsError('Já existe um treino com este título.')
      }
    }

    workout.update({
      title,
      description: data.description === undefined ? undefined : data.description?.trim() || null,
      recurrence: data.recurrence?.trim(),
      exercises: data.exercises?.map((exercise) => exercise.trim()),
    })

    await this.workoutsRepository.save(workout)

    return { workout }
  }
}
