'use client';

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDownAZ, ArrowDownWideNarrow, ArrowUpAZ, ArrowUpNarrowWide } from "lucide-react";
import { useFilters } from "../../store/filters.context";

export function SortControls() {
    const { filters, updateSort } = useFilters();

    return (
        <div className="flex items-center gap-2">
            <Select
                value={filters.sortBy}
                onValueChange={(value) => updateSort(value, filters.sortOrder)}
            >
                <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Sort by..." />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="name">Name</SelectItem>
                    <SelectItem value="tuition">Tuition</SelectItem>
                    <SelectItem value="acceptance">Acceptance Rate</SelectItem>
                    <SelectItem value="population">Student Population</SelectItem>
                    <SelectItem value="sat">SAT Score</SelectItem>
                    <SelectItem value="act">ACT Score</SelectItem>
                </SelectContent>
            </Select>

            <Button
                variant="outline"
                size="icon"
                onClick={() => updateSort(filters.sortBy, filters.sortOrder === 'asc' ? 'desc' : 'asc')}
                className="h-10 w-10"
            >
                {filters.sortOrder === 'asc' ? (
                    <ArrowUpNarrowWide className="h-4 w-4" />
                ) : (
                    <ArrowDownWideNarrow className="h-4 w-4" />
                )}
            </Button>
        </div>
    );
}