export const testEnvironment = (): string => Cypress.expose("environment");

export const createTestUser = () => ({
  name: `Test User ${Date.now()}`,
  email: `test-${Date.now()}@example.com`,
  password: `Test-${Date.now()}!`,
});
