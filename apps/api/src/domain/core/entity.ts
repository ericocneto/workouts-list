import { UniqueEntityId } from './unique-entity-id.js'

export abstract class Entity<Props> {
  protected readonly _id: UniqueEntityId
  protected props: Props

  constructor(props: Props, id?: UniqueEntityId) {
    this.props = props
    this._id = id ?? new UniqueEntityId()
  }

  get id(): string {
    return this._id.toString()
  }
}
