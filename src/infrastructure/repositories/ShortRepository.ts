import type { CreateShorterRequest } from "@/application/dto/ShorterRequest";
import type { Shorter } from "@/domain/entities/Shorter";
import type { IShortRepository } from "@/domain/repositories/IShortRepository";
import { shortApi } from "../api/shortApi";
import { ShorterMapper } from "@/application/mappers/ShorterMapper";

export class ShortRepository implements IShortRepository{
    async getAllShortlinks(): Promise<Shorter[]> {
        const res = await shortApi.getShortLinks();
        if (!res.success || !res.data) {
            throw new Error(res.error ?? "Failed to get shortlinks");
        }
        const shorts = res.data.map((item) => ShorterMapper.toEntity(item));
        return shorts
    }
    async getShortLinkById(id: string): Promise<Shorter | null> {
        const res = await shortApi.getShortLink(id);
        if (!res.success) {
            throw new Error(res.error ?? "Failed to get shortlink");
        }
        return res.data ? ShorterMapper.toEntity(res.data) : null;
    }
    async create(request: CreateShorterRequest): Promise<Shorter> {
        const res = await shortApi.createShortLink(request);
        if (!res.success || !res.data) {
            throw new Error(res.error ?? "Failed to get shortlink");
        }
        return ShorterMapper.toEntity(res.data)
    }

}