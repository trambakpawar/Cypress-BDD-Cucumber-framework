export class EnvironmentUtils {

  static getUsername(): string {
    return Cypress.env('username');
  }

  static getPassword(): string {
    return Cypress.env('password');
  }

  static getEnvironment(): string {
    return Cypress.env('environment');
  }

  static getApiUrl(): string {
    return Cypress.env('apiUrl');
  }
}