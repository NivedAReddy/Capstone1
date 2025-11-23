import { APIResponse, College } from '../types/colleges.types';
import { Filters } from '../types/filters.types';

export interface SearchParams {
    query?: string;
    filters?: Filters;
    signal?: AbortSignal;
}

export async function searchColleges({ filters, signal }: { filters: Filters; signal?: AbortSignal }) {
  const params = new URLSearchParams();

  // append query params based on filters
  if (filters.acceptanceRate) params.append('min_acceptance', filters.acceptanceRate[0].toString());
  if (filters.actScore) params.append('min_act', filters.actScore[0].toString());
  if (filters.satScore) params.append('min_sat', filters.satScore[0].toString());
  if (filters.tuition?.inState) params.append('min_tuition_in', filters.tuition.inState[0].toString());
  if (filters.tuition?.outOfState) params.append('min_tuition_out', filters.tuition.outOfState[0].toString());

  if (filters.diversity) {
    Object.entries(filters.diversity).forEach(([key, value]) => {
      if (value) params.append(key, 'true');
    });
  }

  if (filters.onlineOnly) {
    params.append('distance_only', 'true');
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
  const MAX_RETRIES = 3;
  let retries = 0;
  let error;

  while (retries < MAX_RETRIES) {
    try {
      const response = await fetch(`${apiUrl}/api/college/search?${params.toString()}`, { signal });

      if (!response.ok) {
        throw new Error(`Failed to fetch colleges: ${response.status}`);
      }

      const data: APIResponse = await response.json();
      return data.results;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }

      error = err;
      retries++;
      console.log(`Attempt ${retries} failed, ${MAX_RETRIES - retries} retries left`);

      if (retries < MAX_RETRIES) {
        await new Promise(resolve => setTimeout(resolve, 1000 * retries));
      }
    }
  }

  console.error('Error fetching colleges after retries:', error);
  throw error;
}
