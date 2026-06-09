import { BaseApiClient } from './BaseApiClient';
import type { WorkOrderData } from '../test-data/types';

export class WorkOrdersApi extends BaseApiClient {
  async create(workOrder: WorkOrderData): Promise<unknown> {
    const response = await this.send('POST', '/work-orders', { data: workOrder });
    return response.json();
  }

  async update(id: string, payload: Partial<WorkOrderData>): Promise<unknown> {
    const response = await this.send('PATCH', `/work-orders/${id}`, { data: payload });
    return response.json();
  }

  async release(id: string): Promise<void> {
    await this.send('POST', `/work-orders/${id}/release`);
  }

  async cancel(id: string): Promise<void> {
    await this.send('POST', `/work-orders/${id}/cancel`);
  }

  async delete(id: string): Promise<void> {
    await this.send('DELETE', `/work-orders/${id}`);
  }
}
