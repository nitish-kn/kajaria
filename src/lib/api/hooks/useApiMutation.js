import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../apiClient';

export function useApiMutation(method, url, options) {
  return useMutation(
    async (data) => {
      switch (method) {
        case 'post':
          return await apiClient.post(url, data);
        case 'put':
          return await apiClient.put(url, data);
        case 'patch':
          return await apiClient.patch(url, data);
        case 'delete':
          return await apiClient.delete(url, { data });
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    },
    {
      ...options,
    }
  );
}
