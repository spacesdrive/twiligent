import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SearchField from '@/components/SearchField';
import SortSelect from '@/components/SortSelect';
import { SORT_OPTIONS, typeChipsOf } from './trackedList.ts';
import type { TrackedFilters as TrackedFiltersState } from './useTrackedFilters';

export interface TrackedFiltersProps {
  filters: TrackedFiltersState;
}

interface Choice {
  value: string;
  label: string;
}

interface FilterSelectProps {
  label: string;
  choices: Choice[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

function FilterSelect({ label, choices, value, onChange, className }: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={next => { if (next) onChange(next as string); }} items={choices}>
      <SelectTrigger className={className} aria-label={label}><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {choices.map(choice => <SelectItem key={choice.value} value={choice.value}>{choice.label}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

// the filters of the Tracked content filter bar: search, category, video type, sort; the type counts stay in the labels
export default function TrackedFilters({ filters }: TrackedFiltersProps) {
  const { categories } = filters;
  const typeChoices = typeChipsOf(filters.stats).map(chip => ({
    value: chip.value,
    label: `${chip.value === 'all' ? 'All types' : chip.label} (${chip.count})`,
  }));
  return (
    <>
      <SearchField value={filters.query} onChange={filters.setQuery} placeholder="Search titles, channels and labels" className="w-full lg:w-64" />
      {categories.length > 0 && (
        <FilterSelect
          label="Category"
          className="min-w-40 max-w-56"
          choices={[{ value: 'all', label: 'All categories' }, ...categories.map(category => ({ value: category, label: category }))]}
          value={filters.categoryFilter}
          onChange={filters.setCategoryFilter}
        />
      )}
      <FilterSelect label="Video type" className="min-w-36" choices={typeChoices} value={filters.typeFilter} onChange={filters.setTypeFilter} />
      <SortSelect options={SORT_OPTIONS} value={filters.sort} onChange={filters.setSort} />
    </>
  );
}
