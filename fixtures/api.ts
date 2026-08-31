import { test as base, request as requestFactory, type APIRequestContext } from '@playwright/test';
import { getApiBaseUrl } from '../config/environments';

export type ApiRequestHelper = Pick<APIRequestContext, 'get' | 'post' | 'put' | 'patch' | 'delete'>;

export type ApiFixtures = {
  apiRequest: ApiRequestHelper;
};

export const test = base.extend<ApiFixtures>({
  apiRequest: async ({}, use) => {
    const apiContext = await requestFactory.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });

    const helper: ApiRequestHelper = {
      get: (url, options) => apiContext.get(String(url), options),
      post: (url, options) => apiContext.post(String(url), options),
      put: (url, options) => apiContext.put(String(url), options),
      patch: (url, options) => apiContext.patch(String(url), options),
      delete: (url, options) => apiContext.delete(String(url), options),
    };

    await use(helper);
    await apiContext.dispose();
  },
});

export { expect } from '@playwright/test';
