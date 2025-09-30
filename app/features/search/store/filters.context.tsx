'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Filters } from '../types/filters.types';
import { initialFilters } from '../constants/constants';

interface FiltersContextType {
    filters: Filters,
    updateFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
    resetFilters: () => void;
    updateSort: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
}

const FiltersContext = createContext<FiltersContextType | null>(null);

export function FiltersProvider({ children }: { children: ReactNode }) {
    const [filters, setFilters] = useState<Filters>(initialFilters);

    const updateFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const updateSort = (sortBy: string, sortOrder: 'asc' | 'desc') => {
        setFilters(prev => ({
            ...prev,
            sortBy,
            sortOrder
        }));
    }

    const resetFilters = () => {
        setFilters(initialFilters);
    }

    return (
        <FiltersContext.Provider value={{ filters, updateFilter, resetFilters, updateSort }}>
            {children}
        </FiltersContext.Provider>
    );
}

export function useFilters(): FiltersContextType {
    const context = useContext(FiltersContext);

    if (context === null) {
        throw new Error('useFilters must be used within a FiltersProvider');
    }

    return context;
}