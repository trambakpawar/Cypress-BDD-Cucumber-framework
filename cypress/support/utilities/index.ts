import { faker } from "@faker-js/faker";

export const testEnvironment = (): string => Cypress.expose("TEST_ENV");

export const createTestUser = () => ({
  name: faker.person.fullName(),
  email: faker.internet.email(),
  password: faker.internet.password(),
});
