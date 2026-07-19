import { Workout } from '../../domain/entities/workout.js'

export interface WorkoutsRepository {
  create(workout: Workout): Promise<Workout>
  findById(id: string): Promise<Workout | null>
  findManyByUserId(userId: string): Promise<Workout[]>
  findByUserIdAndTitle(userId: string, title: string): Promise<Workout | null>
  save(workout: Workout): Promise<Workout>
  delete(id: string): Promise<void>
}
