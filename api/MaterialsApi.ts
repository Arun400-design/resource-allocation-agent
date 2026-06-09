import { BaseApiClient } from './BaseApiClient';
import type { MaterialData } from '../test-data/types';

export class MaterialsApi extends BaseApiClient {
  async create(material: MaterialData): Promise<unknown> {
    const response = await this.send('POST', '/materials', { data: material });
    return response.json();
  }

  async reserve(materialId: string, quantity: number): Promise<unknown> {
    const response = await this.send('POST', `/materials/${materialId}/reservations`, { data: { quantity } });
    return response.json();
  }
}
