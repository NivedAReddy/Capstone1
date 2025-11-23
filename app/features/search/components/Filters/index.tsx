'use client';

import { useFilters } from '../../store/filters.context';
import { DoubleRangeFilter } from './DoubleRangeFilter';
import { CheckboxFilter } from './CheckboxFilter';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const diversityOptions = [
  { id: 'historically_black', label: 'Historically Black' },
  { id: 'predominantly_black', label: 'Predominantly Black' },
  { id: 'hispanic', label: 'Hispanic-Serving' },
  { id: 'tribal', label: 'Tribal' },
  { id: 'aanipi', label: 'AANIPI' },
  { id: 'nant', label: 'Native American Non-Tribal' },
];

export function FiltersPanel() {
  const { filters, updateFilter } = useFilters();

  return (
    <div className="space-y-6 pr-2">
      {/* Academic Criteria */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Academic Criteria</h3>
        <div className="space-y-5">
          <DoubleRangeFilter
            title="Acceptance Rate"
            value={filters.acceptanceRate}
            min={0}
            max={100}
            onChange={(value) => updateFilter('acceptanceRate', value)}
            formatValue={(val) => `${val}%`}
          />
          <DoubleRangeFilter
            title="ACT Score"
            value={filters.actScore}
            min={1}
            max={36}
            onChange={(value) => updateFilter('actScore', value)}
          />
          <DoubleRangeFilter
            title="SAT Score"
            value={filters.satScore}
            min={400}
            max={1600}
            step={25}
            onChange={(value) => updateFilter('satScore', value)}
          />
          <DoubleRangeFilter
            title="Graduation Rate"
            value={filters.graduationRate}
            min={0}
            max={100}
            onChange={(value) => updateFilter('graduationRate', value)}
            formatValue={(val) => `${val}%`}
          />
        </div>
      </div>

      <Separator />

      {/* Financial Considerations */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Financial Considerations</h3>
        <div className="space-y-5">
          <DoubleRangeFilter
            title="In-State Tuition"
            value={filters.tuition.inState}
            min={0}
            max={70000}
            step={1000}
            onChange={(value) =>
              updateFilter('tuition', { ...filters.tuition, inState: value })
            }
            formatValue={(val) => `$${val.toLocaleString()}`}
          />
          <DoubleRangeFilter
            title="Out-of-State Tuition"
            value={filters.tuition.outOfState}
            min={0}
            max={70000}
            step={1000}
            onChange={(value) =>
              updateFilter('tuition', { ...filters.tuition, outOfState: value })
            }
            formatValue={(val) => `$${val.toLocaleString()}`}
          />
        </div>
      </div>

      <Separator />

      {/* Diversity */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Diversity Classifications</h3>
        <CheckboxFilter
          title=""
          options={diversityOptions}
          values={filters.diversity}
          onChange={(id, checked) =>
            updateFilter('diversity', { ...filters.diversity, [id]: checked })
          }
        />
      </div>

      <Separator />

      {/* Location */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Location</h3>
        <div className="space-y-3">
          <Input type="text" placeholder="Enter state" className="h-9" value={filters.state || ''} onChange={(e) => updateFilter('state', e.target.value)} />
        </div>
      </div>
      <Separator />
      <Separator />
    </div>
  );
}