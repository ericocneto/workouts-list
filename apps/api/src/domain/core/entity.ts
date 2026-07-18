import { UniqueEntityId } from "./utils/UniqueEntityId.js\"

export class Entity {
    public id: string

    constructor(id:string) {
        this.id = id ?? new UniqueEntityId()
    }
}