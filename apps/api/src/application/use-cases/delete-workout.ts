import { NotAllowedError } from '../errors/not-allowed-error.js'
import { ResourceNotFoundError } from '../errors/resource-not-found-error.js'
import type { WorkoutsRepository } from '../repositories/workouts-repository.js'

export class DeleteWorkoutUseCase {
  constructor(private readonly workoutsRepository: WorkoutsRepository) {}

  async execute(userId: string, workoutId: string): Promise<void> {
    const workout = await this.workoutsRepository.findById(workoutId)

    if (!workout) throw new ResourceNotFoundError('Treino não encontrado.')
    if (workout.userId !== userId) throw new NotAllowedError('Ação não permitida.')

    await this.workoutsRepository.delete(workoutId)
  }
}
