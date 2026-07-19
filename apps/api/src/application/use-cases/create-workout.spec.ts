import { describe, expect, it } from 'vitest'

import type { WorkoutsRepository } from '../repositories/workouts-repository.js'
import { Workout } from '../../domain/entities/workout.js'
import { ResourceAlreadyExistsError } from '../errors/resource-already-exists-error.js'
import { CreateWorkoutUseCase } from './create-workout.js'

class InMemoryWorkoutsRepository implements WorkoutsRepository {
  items: Workout[] = []

  async create(workout: Workout): Promise<Workout> {
    this.items.push(workout)
    return workout
  }

  async findById(id: string): Promise<Workout | null> {
    return this.items.find((workout) => workout.id === id) ?? null
  }

  async findManyByUserId(userId: string): Promise<Workout[]> {
    return this.items.filter((workout) => workout.userId === userId)
  }

  async findByUserIdAndTitle(userId: string, title: string): Promise<Workout | null> {
    return this.items.find((workout) => workout.userId === userId && workout.title === title) ?? null
  }

  async save(workout: Workout): Promise<Workout> {
    const index = this.items.findIndex((item) => item.id === workout.id)
    this.items[index] = workout
    return workout
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter((workout) => workout.id !== id)
  }
}

describe('CreateWorkoutUseCase', () => {
  it('creates a workout for its owner', async () => {
    const repository = new InMemoryWorkoutsRepository()
    const sut = new CreateWorkoutUseCase(repository)

    const { workout } = await sut.execute({
      userId: 'user-1',
      title: 'Treino A',
      recurrence: 'Segunda e quinta',
      exercises: ['Supino reto'],
    })

    expect(workout.id).toEqual(expect.any(String))
    expect(repository.items).toHaveLength(1)
    expect(repository.items[0]?.exercises).toEqual(['Supino reto'])
  })

  it('does not allow duplicate workout titles for the same user', async () => {
    const repository = new InMemoryWorkoutsRepository()
    const sut = new CreateWorkoutUseCase(repository)
    const request = {
      userId: 'user-1',
      title: 'Treino A',
      recurrence: 'Semanal',
      exercises: [],
    }

    await sut.execute(request)

    await expect(sut.execute(request)).rejects.toBeInstanceOf(ResourceAlreadyExistsError)
  })
})
