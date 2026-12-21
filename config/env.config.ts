import dev from './environments/dev.json';
import qa from './environments/qa.json';
import sit from './environments/sit.json';
import uat from './environments/uat.json';

const environments = {
  dev,
  qa,
  sit,
  uat
};

export type Environment = keyof typeof environments;

export function getEnvironmentConfig(
  environment: string
) {

  if (!Object.prototype.hasOwnProperty.call(
    environments,
    environment
  )) {
    throw new Error(
      `Invalid environment: ${environment}`
    );
  }

  return environments[environment as Environment];
}