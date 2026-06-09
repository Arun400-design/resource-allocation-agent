import { BaseApiClient } from './BaseApiClient';

export class ReportsApi extends BaseApiClient {
  async getUtilization(): Promise<unknown> {
    const response = await this.send('GET', '/reports/utilization');
    return response.json();
  }

  async getKpis(): Promise<unknown> {
    const response = await this.send('GET', '/reports/kpis');
    return response.json();
  }
}
