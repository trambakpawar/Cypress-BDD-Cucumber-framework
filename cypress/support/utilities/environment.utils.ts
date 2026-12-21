export class EnvironmentUtils {
  static getUsername(): string {
    const username = Cypress.expose("username");
    if (!username) {
      throw new Error(
        `Missing username for environment "${this.getEnvironment()}".`,
      );
    }
    return username;
  }

  static getPassword(): string {
    const password = Cypress.expose("password");
    if (!password) {
      throw new Error(
        `Missing password for environment "${this.getEnvironment()}".`,
      );
    }
    return password;
  }

  static getEnvironment(): string {
    return Cypress.expose("environment");
  }

  static getApiUrl(): string {
    return Cypress.expose("apiBaseUrl");
  }
}
