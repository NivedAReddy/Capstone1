import { useState, useEffect, useRef, useCallback } from 'react';
import { College } from '../types/colleges.types';
import { Filters } from '../types/filters.types';
import { searchColleges } from '../services/search.service';

interface SearchState {
  colleges: College[];
  isLoading: boolean;
  error: string | null;
}

export function useSearch(query: string, filters: Filters) {
  const [state, setState] = useState<SearchState>({
    colleges: [],
    isLoading: false,
    error: null
  });
  
  const timeoutRef = useRef<NodeJS.Timeout>();
  const abortControllerRef = useRef<AbortController | null>(null);

  const performSearch = useCallback(async () => {
    // Cancel any previous requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create a new abort controller for this request
    abortControllerRef.current = new AbortController();
    
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const results = await searchColleges({ 
        filters,
        signal: abortControllerRef.current.signal
      });
      
      setState({
        colleges: results,
        isLoading: false,
        error: null
      });
    } catch (err) {
      // Don't update state if the request was aborted
      if (err instanceof DOMException && err.name === 'AbortError') {
        console.log('Search request was aborted');
        return;
      }

      console.error('Search failed:', err);
      setState({
        colleges: [],
        isLoading: false,
        error: err instanceof Error ? err.message : 'Failed to fetch colleges'
      });
    }
  }, [query, filters]);

  useEffect(() => {
    setState(prev => ({ ...prev, isLoading: true }));

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      performSearch();
    }, 300);

    // Clean up function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Abort any in-progress fetch when component unmounts or dependencies change
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [performSearch]);

  // Function to retry the search
  const retrySearch = () => {
    performSearch();
  };

  return { ...state, retrySearch };
}