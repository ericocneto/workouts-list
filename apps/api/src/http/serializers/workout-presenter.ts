import type { Workout } from '../../domain/entities/workout.js'

export function workoutPresenter(workout: Workout) {
  return {
    id: workout.id,
    title: workout.title,
    description: workout.description ?? null,
    recurrence: workout.recurrence,
    exercises: workout.exercises,
    createdAt: workout.createdAt,
    updatedAt: workout.updatedAt,
  }
}
