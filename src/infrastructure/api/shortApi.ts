import { apiClient, type ApiResponse } from './apiClient'
import type { ShorterDto } from '../dto/ShorterDto'
import type { CreateShorterRequest } from '@/application/dto/ShorterRequest'

export class ShortApi {
  async getShortLinks(): Promise<ApiResponse<ShorterDto[]>> {
    return apiClient.get<ShorterDto[]>('/shorters')
  }

  async getShortLink(id: string): Promise<ApiResponse<ShorterDto>> {
    return apiClient.get<ShorterDto>(`/shorters/${id}`)
  }

  async createShortLink(request: CreateShorterRequest): Promise<ApiResponse<ShorterDto>> {
    return apiClient.post<ShorterDto>(`/shorters`, request)
  }
}

export const shortApi = new ShortApi()
