import { APIResponse, College } from '../types/colleges.types';
import { Filters } from '../types/filters.types';

export interface SearchParams {
    query?: string;
    filters?: Filters;
    signal?: AbortSignal;
}

export async function searchColleges({ filters, signal, page = 1, }: { filters: Filters; signal?: AbortSignal, page?: number }) {
  const params = new URLSearchParams();

  // append query params based on filters
  if (filters.acceptanceRate && (filters.acceptanceRate[0] !== 0 || filters.acceptanceRate[1] !== 100)) params.append('min_acceptance', filters.acceptanceRate[0].toString());
  if (filters.actScore && (filters.actScore[0] !== 1 || filters.actScore[1] !== 36)) params.append('min_act', filters.actScore[0].toString());
  if (filters.satScore && (filters.satScore[0] !== 400 || filters.satScore[1] !== 1600)) params.append('min_sat', filters.satScore[0].toString());
  if (filters.tuition?.inState && (filters.tuition.inState[0] !== 0 || filters.tuition.inState[1] !== 70000)) params.append('min_tuition_in', filters.tuition.inState[0].toString());
  if (filters.tuition?.outOfState && (filters.tuition.outOfState[0] !== 0 || filters.tuition.outOfState[1] !== 70000)) params.append('min_tuition_out', filters.tuition.outOfState[0].toString());
  if(filters.state && filters.state.trim()) {
    params.append('state', filters.state.trim().toUpperCase());
  }

  if (filters.diversity) {
    Object.entries(filters.diversity).forEach(([key, value]) => {
      if (value) params.append(key, 'true');
    });
  }

  if (filters.onlineOnly) {
    params.append('online_only', 'true');
  }
  params.append('page', page.toString()); //new edit adding line for page number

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
