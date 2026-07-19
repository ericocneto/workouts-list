import type { WorkoutsRepository } from '../repositories/workouts-repository.js'
import { Workout } from '../../domain/entities/workout.js'

export class ListWorkoutsUseCase {
  constructor(private readonly workoutsRepository: WorkoutsRepository) {}

  async execute(userId: string): Promise<{ workouts: Workout[] }> {
    const workouts = await this.workoutsRepository.findManyByUserId(userId)
    return { workouts }
  }
}
