import { BaseApiClient } from './BaseApiClient';

export class AuthApi extends BaseApiClient {
  /**
   * Authenticates a user and returns the response payload for token assertions.
   */
  async login(username: string, password: string): Promise<unknown> {
    const response = await this.send('POST', '/auth/login', { data: { username, password } });
    return response.json();
  }

  /**
   * Invalidates the current user session.
   */
  async logout(): Promise<void> {
    await this.send('POST', '/auth/logout');
  }
}
