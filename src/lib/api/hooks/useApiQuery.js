import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../apiClient';

// Function to check if the response has a nested "data" property
function isApiResponse(response) {
  return (
    typeof response === 'object' &&
    response !== null &&
    'data' in response
  );
}

export function useApiQuery(key, url, params, options) {
  return useQuery({
    queryKey: [key, ...(params ? [params] : [])],
    queryFn: async () => {
      try {
        const response = await apiClient.get(url, { params });
        console.log('API Response:', response);

        if (isApiResponse(response)) {
          return response.data;
        }

        // If it's not in the expected format, assume it's the data directly
        return response;
      } catch (error) {
        console.error('API Error:', error);
        if (error instanceof Error) {
          throw error;
        }
        throw new Error('An unknown error occurred');
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
    ...options,
  });
}
