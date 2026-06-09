import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export class BaseApiClient {
  protected readonly logger: Logger;

  constructor(protected readonly request: APIRequestContext, scope: string) {
    this.logger = new Logger(scope);
  }

  /**
   * Sends a request and validates that the service returned a successful response.
   */
  protected async send(method: string, url: string, options: Parameters<APIRequestContext['fetch']>[1] = {}): Promise<APIResponse> {
    this.logger.info(`${method} ${url}`);
    const response = await this.request.fetch(url, { method, ...options });
    await expect(response, `${method} ${url} should succeed`).toBeOK();
    return response;
  }
}
