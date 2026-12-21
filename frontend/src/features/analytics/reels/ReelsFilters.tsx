import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SearchField from '@/components/SearchField';
import SortSelect from '@/components/SortSelect';
import { LIKE_TIERS } from '@/lib/library';
import { fmtNum } from '../../../utils/formatters';
import { IG_CONTENT_TYPES, IG_CONTENT_TYPE_META } from '../../../utils/instagramContent';
import type { AppAccount } from '../../../utils/formatters';
import { MEDIA_SORT_OPTIONS } from './reelsLibrary.ts';
import type { MediaSortField, MediaTypeTotals } from './reelsLibrary.ts';

export interface ReelsFilterValues {
  search: string;
  accountFilter: string;
  typeFilter: string;
  tier: string;
  sortField: MediaSortField;
}

export interface ReelsFilterHandlers {
  onSearchChange: (value: string) => void;
  onAccountChange: (value: string) => void;
  onTierChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onTypeChange: (value: string) => void;
}

export interface ReelsFiltersProps {
  igAccounts: AppAccount[];
  itemCount: number;
  typeTotals: MediaTypeTotals;
  filters: ReelsFilterValues;
  handlers: ReelsFilterHandlers;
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

// the counts stay in the labels, so the dropdown still tells how many of each type there are
function typeChoicesOf(itemCount: number, typeTotals: MediaTypeTotals): Choice[] {
  return [
    { value: 'all', label: `All types (${fmtNum(itemCount)})` },
    ...IG_CONTENT_TYPES.map(type => ({ value: type, label: `${IG_CONTENT_TYPE_META[type].plural} (${fmtNum(typeTotals[type].count)})` })),
  ];
}

// the filters of the Instagram content filter bar, as on Videos: search, account, type, likes, sort
export default function ReelsFilters({ igAccounts, itemCount, typeTotals, filters, handlers }: ReelsFiltersProps) {
  return (
    <>
      <SearchField value={filters.search} onChange={handlers.onSearchChange} placeholder="Search captions" className="w-full lg:w-60" />
      {igAccounts.length > 1 && (
        <FilterSelect
          label="Account"
          className="min-w-40 max-w-56"
          choices={[{ value: 'all', label: 'All accounts' }, ...igAccounts.map(account => ({ value: account.id, label: account.title || account.username || 'Account' }))]}
          value={filters.accountFilter}
          onChange={handlers.onAccountChange}
        />
      )}
      <FilterSelect label="Content type" className="min-w-36" choices={typeChoicesOf(itemCount, typeTotals)} value={filters.typeFilter} onChange={handlers.onTypeChange} />
      <FilterSelect label="Likes" className="min-w-32" choices={LIKE_TIERS} value={filters.tier} onChange={handlers.onTierChange} />
      <SortSelect options={MEDIA_SORT_OPTIONS} value={filters.sortField} onChange={handlers.onSortChange} />
    </>
  );
}
