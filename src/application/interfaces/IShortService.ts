import type { Shorter } from "@/domain/entities/Shorter";
import type { CreateShorterRequest } from "../dto/ShorterRequest";

export interface IShortService {
  getAllShortlinks(): Promise<Shorter[]>;

  getShortLinkById(id: string): Promise<Shorter | null>;

  create(request: CreateShorterRequest): Promise<Shorter>;
}