import { defineConfig } from 'cypress';

import dotenv from 'dotenv';

import createBundler from
  '@bahmutov/cypress-esbuild-preprocessor';

import {
  addCucumberPreprocessorPlugin
} from '@badeball/cypress-cucumber-preprocessor';

import {
  createEsbuildPlugin
} from '@badeball/cypress-cucumber-preprocessor/esbuild';

import {
  getEnvironmentConfig
} from './config/env.config';

dotenv.config();

async function setupNodeEvents(
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions
): Promise<Cypress.PluginConfigOptions> {

  // Configure Cucumber
  await addCucumberPreprocessorPlugin(on, config);

  // Configure environment
  const environment = String(
    config.env.environment || 'qa'
  ).toLowerCase();

  const envConfig = getEnvironmentConfig(environment);

  config.baseUrl = envConfig.baseUrl;

  config.env = {
    ...config.env,
    ...envConfig,
    environment,
    username: process.env[
      `${environment.toUpperCase()}_USERNAME`
    ],
    password: process.env[
      `${environment.toUpperCase()}_PASSWORD`
    ]
  };

  // Configure Esbuild
  on(
    'file:preprocessor',
    createBundler({
      plugins: [
        createEsbuildPlugin(config)
      ]
    })
  );

  return config;
}

export default defineConfig({

  e2e: {
    specPattern: 'cypress/e2e/features/**/*.feature',

    supportFile: 'cypress/e2e/support/hooks.ts',

    defaultCommandTimeout: 10000,

    pageLoadTimeout: 30000,

    retries: {
      runMode: 2,
      openMode: 0
    },

    screenshotOnRunFailure: true,

    video: true,

    setupNodeEvents
  }
});