export type EnvironmentName = 'local' | 'staging' | 'production';

export type EnvironmentConfig = {
  name: EnvironmentName;
  uiBaseUrl: string;
  apiBaseUrl: string;
  defaultUser: {
    username: string;
    password: string;
  };
};

export const environments: Record<EnvironmentName, EnvironmentConfig> = {
  local: {
    name: 'local',
    uiBaseUrl: 'https://opensource-demo.orangehrmlive.com',
    apiBaseUrl: 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2',
    defaultUser: {
      username: 'Admin',
      password: 'admin123',
    },
  },
  staging: {
    name: 'staging',
    uiBaseUrl: 'https://staging-orangehrm.example.com',
    apiBaseUrl: 'https://staging-orangehrm.example.com/web/index.php/api/v2',
    defaultUser: {
      username: 'Admin',
      password: 'admin123',
    },
  },
  production: {
    name: 'production',
    uiBaseUrl: 'https://orangehrm.example.com',
    apiBaseUrl: 'https://orangehrm.example.com/web/index.php/api/v2',
    defaultUser: {
      username: 'Admin',
      password: 'admin123',
    },
  },
};

export function getEnvironmentName(environment: string = process.env.ENVIRONMENT ?? 'local'): EnvironmentName {
  const selectedEnvironment = environment as EnvironmentName;

  if (selectedEnvironment in environments) {
    return selectedEnvironment;
  }

  return 'local';
}

export function getEnvironmentConfig(environment: string = process.env.ENVIRONMENT ?? 'local'): EnvironmentConfig {
  return environments[getEnvironmentName(environment)];
}

export function getBaseUrl(environment: string = process.env.ENVIRONMENT ?? 'local'): string {
  return process.env.BASE_URL ?? getEnvironmentConfig(environment).uiBaseUrl;
}

export function getApiBaseUrl(environment: string = process.env.ENVIRONMENT ?? 'local'): string {
  return process.env.API_BASE_URL ?? getEnvironmentConfig(environment).apiBaseUrl;
}
