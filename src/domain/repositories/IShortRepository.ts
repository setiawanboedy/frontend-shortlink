import type { CreateShorterRequest } from "@/application/dto/ShorterRequest"
import type { Shorter } from "../entities/Shorter"

export interface IShortRepository {
  getAllShortlinks(): Promise<Shorter[]>;

  getShortLinkById(id: string): Promise<Shorter | null>;

  create(request: CreateShorterRequest): Promise<Shorter>;
}