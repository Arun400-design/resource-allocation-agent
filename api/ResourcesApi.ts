import { BaseApiClient } from './BaseApiClient';
import type { MachineData, OperatorData } from '../test-data/types';

export class ResourcesApi extends BaseApiClient {
  async createOperator(operator: OperatorData): Promise<unknown> {
    const response = await this.send('POST', '/operators', { data: operator });
    return response.json();
  }

  async createMachine(machine: MachineData): Promise<unknown> {
    const response = await this.send('POST', '/machines', { data: machine });
    return response.json();
  }

  async updateMachineStatus(machineId: string, status: string): Promise<void> {
    await this.send('PATCH', `/machines/${machineId}/status`, { data: { status } });
  }

  async assignResources(workOrderId: string, operatorId: string, machineId: string, materialId: string): Promise<unknown> {
    const response = await this.send('POST', '/allocations', { data: { workOrderId, operatorId, machineId, materialId } });
    return response.json();
  }
}
