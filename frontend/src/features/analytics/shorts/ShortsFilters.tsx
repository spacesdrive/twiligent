import SearchField from '@/components/SearchField';
import SortSelect from '@/components/SortSelect';
import { ChannelSelect, TierSelect } from '../videos/VideoFilters';
import type { LibraryChannel } from '../videos/videoLibrary.ts';
import type { ShortsSortField, ShortsSortOption } from './shortsLibrary.ts';

export interface ShortsFiltersProps {
  channels: LibraryChannel[];
  sortOptions: ShortsSortOption[];
  search: string;
  onSearchChange: (value: string) => void;
  channelFilter: string;
  onChannelChange: (value: string) => void;
  sortField: ShortsSortField;
  onSortChange: (value: string) => void;
  tier: string;
  onTierChange: (value: string) => void;
}

// the filters of the Shorts filter bar, left to right as on Videos: search, channel, views, sort
export default function ShortsFilters({
  channels, sortOptions, search, onSearchChange, channelFilter, onChannelChange, sortField, onSortChange, tier, onTierChange,
}: ShortsFiltersProps) {
  return (
    <>
      <SearchField value={search} onChange={onSearchChange} placeholder="Search Shorts" className="w-full lg:w-60" />
      {channels.length > 1 && <ChannelSelect channels={channels} value={channelFilter} onChange={onChannelChange} />}
      <TierSelect value={tier} onChange={onTierChange} />
      <SortSelect options={sortOptions} value={sortField} onChange={onSortChange} />
    </>
  );
}
