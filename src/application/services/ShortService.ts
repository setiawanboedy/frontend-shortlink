import type { Shorter } from "@/domain/entities/Shorter";
import type { CreateShorterRequest } from "../dto/ShorterRequest";
import type { IShortService } from "../interfaces/IShortService";
import type { ShortRepository } from "@/infrastructure/repositories/ShortRepository";

export class ShortService implements IShortService {
    constructor(private readonly shortRepository: ShortRepository){}

    async getAllShortlinks(): Promise<Shorter[]> {
        try {
            const shorts = await this.shortRepository.getAllShortlinks();
            return shorts;
        } catch (error) {
            throw new Error(`Failed get short links: ${error}`)
        }
    }
    async getShortLinkById(id: string): Promise<Shorter | null> {
        try {
            const short = this.shortRepository.getShortLinkById(id);
            return short;
        } catch (error) {
            throw new Error(`Failed get short link: ${error}`)
        }
    }
    async create(request: CreateShorterRequest): Promise<Shorter> {
        try {
            const short = await this.shortRepository.create(request);
            return short;
        } catch (error) {
            throw new Error(`Failed create short link: ${error}`)
        }
    }

}