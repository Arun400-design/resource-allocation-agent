export type TestEnvironment = {
  baseUrl: string;
  apiBaseUrl: string;
  authUsername: string;
  authPassword: string;
};

/**
 * Reads the current test environment from process variables with local defaults.
 */
export function getEnvironment(): TestEnvironment {
  return {
    baseUrl: process.env.BASE_URL || 'http://127.0.0.1:4173',
    apiBaseUrl: process.env.API_BASE_URL || 'http://127.0.0.1:4173/api',
    authUsername: process.env.AUTH_USERNAME || 'supervisor@example.com',
    authPassword: process.env.AUTH_PASSWORD || 'Password123!'
  };
}
