import { defineConfig } from "cypress";

import dotenv from "dotenv";

import createBundler from "@bahmutov/cypress-esbuild-preprocessor";

import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";

import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";

import { getEnvironmentConfig } from "./config/env.config";

dotenv.config();

async function setupNodeEvents(
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions,
): Promise<Cypress.PluginConfigOptions> {
  // Configure Cucumber
  await addCucumberPreprocessorPlugin(on, config);

  // Configure environment
  const environment = String(config.env.environment || "qa").toLowerCase();

  const envConfig = getEnvironmentConfig(environment);

  config.baseUrl = envConfig.baseUrl;

  const username = process.env[`${environment.toUpperCase()}_USERNAME`] || "";
  const password = process.env[`${environment.toUpperCase()}_PASSWORD`] || "";

  config.env = {
    ...config.env,
    ...envConfig,
    environment,
    username,
    password,
    apiBaseUrl: envConfig.apiBaseUrl,
  };

  config.expose = {
    ...config.expose,
    environment,
    username,
    password,
    apiBaseUrl: envConfig.apiBaseUrl,
  };

  // Configure Esbuild
  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    }),
  );

  return config;
}

export default defineConfig({
  e2e: {
    specPattern: "cypress/e2e/features/**/*.feature",
    supportFile: "cypress/support/e2e.ts",
    testIsolation: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    screenshotOnRunFailure: true,
    video: false,
    screenshotsFolder: "reports/screenshots",
    videosFolder: "reports/videos",
    setupNodeEvents,
  },
});
