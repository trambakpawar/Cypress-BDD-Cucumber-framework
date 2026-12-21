export const selectors = {
  login: {
    username: '[data-cy="username"]',
    password: '[data-cy="password"]',
    submit: '[data-cy="login-submit"]',
    loginButton: '[data-cy="login-submit"]',
    error: '[data-cy="login-error"]',
  },
  dashboard: {
    heading: '[data-cy="dashboard-heading"]',
    title: '[data-cy="dashboard-heading"]',
  },
} as const;
