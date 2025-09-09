import type { Shorter } from "@/domain/entities/Shorter";
import type { ShorterDto } from "@/infrastructure/dto/ShorterDto";

export class ShorterMapper {
    static toEntity(dto: ShorterDto): Shorter {
        return {
            id: dto.id,
            name: dto.name,
            originalUrl: dto.originalUrl,
            shortUrl: dto.shortUrl,
            createdAt: dto.createdAt
        }
    }
}