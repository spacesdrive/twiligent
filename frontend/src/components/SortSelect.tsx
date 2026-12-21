import FilterSelect from '@/components/FilterSelect';
import type { FilterChoice } from '@/components/FilterSelect';

export type SortOption = FilterChoice;

export interface SortSelectProps {
  options: readonly SortOption[];
  value: string;
  onChange: (value: string) => void;
}

// the one sort control for every library, in grid and list alike
export default function SortSelect({ options, value, onChange }: SortSelectProps) {
  return <FilterSelect label="Sort by" className="min-w-40" choices={options} value={value} onChange={onChange} />;
}
