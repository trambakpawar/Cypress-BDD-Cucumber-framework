export class ApiUtils {
  static getUsersUrl(): string {
    return `${Cypress.expose("apiBaseUrl")}/users`;
  }

  static get<T = unknown>(
    url: string,
    options: Partial<Cypress.RequestOptions> = {},
  ): Cypress.Chainable<Cypress.Response<T>> {
    return cy.request<T>({
      method: "GET",
      failOnStatusCode: true,
      ...options,
      url,
    });
  }

  static post<T = unknown>(
    url: string,
    body: Cypress.RequestBody,
    options: Partial<Cypress.RequestOptions> = {},
  ): Cypress.Chainable<Cypress.Response<T>> {
    return cy.request<T>({
      method: "POST",
      failOnStatusCode: true,
      ...options,
      url,
      body,
    });
  }
}
