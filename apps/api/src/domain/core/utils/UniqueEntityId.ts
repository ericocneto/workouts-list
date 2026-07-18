// core/utils/id.ts
import { randomUUID } from "node:crypto";

export class UniqueEntityId {
  static generate(): string {
    return randomUUID();
  }
}