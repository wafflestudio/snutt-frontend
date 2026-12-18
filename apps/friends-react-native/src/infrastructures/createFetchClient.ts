import { ApiClient } from '../clients/apiClient';

/**
 * v2 API 클라이언트. 인증 헤더:
 * - `Authorization: Bearer <accessToken>` (native prop `x-access-token`)
 * - `x-os-type: <osType>` (native prop `x-os-type`)
 * - `x-client-key: <clientKey>` (native prop `x-access-apikey`)
 */
export const createFetchClient = (baseUrl: string, token: string, clientKey: string, osType: string): ApiClient => {
  const headers = {
    Authorization: `Bearer ${token}`,
    'x-os-type': osType,
    'x-client-key': clientKey,
    'Content-Type': 'application/json',
  } as const;

  const parseResponse = async (response: Response): Promise<unknown> => {
    const text = await response.text();
    if (!response.ok) throw JSON.parse(text);
    return text ? JSON.parse(text) : null;
  };

  return {
    get: async <T>(url: string) => {
      const response = await fetch(`${baseUrl}${url}`, { headers });
      return parseResponse(response) as Promise<T>;
    },

    post: async <T>(url: string, body?: Record<string, unknown>) => {
      const response = await fetch(`${baseUrl}${url}`, {
        method: 'POST',
        headers,
        body: body && JSON.stringify(body),
      });
      return parseResponse(response) as Promise<T>;
    },

    patch: async <T>(url: string, body?: Record<string, unknown>) => {
      const response = await fetch(`${baseUrl}${url}`, {
        method: 'PATCH',
        headers,
        body: body && JSON.stringify(body),
      });
      return parseResponse(response) as Promise<T>;
    },

    delete: async <T>(url: string) => {
      const response = await fetch(`${baseUrl}${url}`, { method: 'DELETE', headers });
      return parseResponse(response) as Promise<T>;
    },
  };
};
