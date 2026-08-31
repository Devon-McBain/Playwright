import { getEnvironmentConfig, type EnvironmentName } from '../config/environments';

export type AccountUser = {
  username: string;
  password: string;
};

export type TestData = {
  environment: EnvironmentName;
  users: {
    admin: AccountUser;
    standard: AccountUser;
  };
  ui: {
    homeTitle: string;
  };
};

export function getEnvironmentSpecificData(environment: string = process.env.ENVIRONMENT ?? 'local'): TestData {
  const config = getEnvironmentConfig(environment);

  return {
    environment: config.name,
    users: {
      admin: config.defaultUser,
      standard: {
        username: `${config.name}.user@demo.local`,
        password: `${config.name}-demo-password`,
      },
    },
    ui: {
      homeTitle: `${config.name.toUpperCase()} Home`,
    },
  };
}
