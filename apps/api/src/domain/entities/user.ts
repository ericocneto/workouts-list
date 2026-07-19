import { Entity } from '../core/entity.js'
import { UniqueEntityId } from '../core/unique-entity-id.js'

interface UserProps {
  name: string
  email: string
  passwordHash: string
  createdAt?: Date
}

export class User extends Entity<UserProps> {
  static create(props: UserProps, id?: UniqueEntityId): User {
    return new User(props, id)
  }

  get name(): string {
    return this.props.name
  }

  get email(): string {
    return this.props.email
  }

  get passwordHash(): string {
    return this.props.passwordHash
  }

  get createdAt(): Date {
    return this.props.createdAt ?? new Date()
  }
}
