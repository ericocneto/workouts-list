import { Entity } from '../core/entity.js'
import { UniqueEntityId } from '../core/unique-entity-id.js'

interface WorkoutProps {
  userId: string
  title: string
  description?: string | null
  recurrence: string
  exercises: string[]
  createdAt?: Date
  updatedAt?: Date
}

export class Workout extends Entity<WorkoutProps> {
  static create(props: WorkoutProps, id?: UniqueEntityId): Workout {
    return new Workout(props, id)
  }

  get userId(): string {
    return this.props.userId
  }

  get title(): string {
    return this.props.title
  }

  get description(): string | null | undefined {
    return this.props.description
  }

  get recurrence(): string {
    return this.props.recurrence
  }

  get exercises(): string[] {
    return this.props.exercises
  }

  get createdAt(): Date {
    return this.props.createdAt ?? new Date()
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt
  }

  update(data: Partial<Pick<WorkoutProps, 'title' | 'description' | 'recurrence' | 'exercises'>>): void {
    this.props = {
      ...this.props,
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.recurrence !== undefined && { recurrence: data.recurrence }),
      ...(data.exercises !== undefined && { exercises: data.exercises }),
      updatedAt: new Date(),
    }
  }
}
