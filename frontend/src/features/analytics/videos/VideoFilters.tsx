import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SearchField from '@/components/SearchField';
import SortSelect from '@/components/SortSelect';
import type { SortOption } from '@/components/SortSelect';
import { VIEW_TIERS } from '@/lib/library';
import LayoutToggle from './LayoutToggle';
import type { LayoutMode } from './LayoutToggle';
import type { LibraryChannel } from './videoLibrary.ts';

export interface ChannelSelectProps {
  channels: LibraryChannel[];
  value: string;
  onChange: (value: string) => void;
}

export function ChannelSelect({ channels, value, onChange }: ChannelSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={next => { if (next) onChange(next as string); }}
      items={[{ value: 'all', label: 'All channels' }, ...channels.map(channel => ({ value: channel.id, label: channel.title }))]}
    >
      <SelectTrigger className="min-w-40 max-w-56" aria-label="Channel"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="all">All channels</SelectItem>
          {channels.map(channel => <SelectItem key={channel.id} value={channel.id}>{channel.title}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export interface VideoFiltersProps {
  channels: LibraryChannel[];
  search: string;
  onSearchChange: (value: string) => void;
  channelFilter: string;
  onChannelChange: (value: string) => void;
  sortOptions: readonly SortOption[];
  sortKey: string;
  onSortChange: (value: string) => void;
  viewMode: LayoutMode;
  onViewModeChange: (value: LayoutMode) => void;
  tier: string;
  onTierChange: (value: string) => void;
}

export interface TierSelectProps {
  value: string;
  onChange: (value: string) => void;
}

// a dropdown instead of chips, so the whole filter row fits the 48 px filter bar
export function TierSelect({ value, onChange }: TierSelectProps) {
  return (
    <Select value={value} onValueChange={next => { if (next) onChange(next as string); }} items={[...VIEW_TIERS]}>
      <SelectTrigger className="min-w-32" aria-label="Views"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {VIEW_TIERS.map(tier => <SelectItem key={tier.value} value={tier.value}>{tier.label}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

// the filters of the Videos filter bar, left to right: search, channel, views, sort, layout
export default function VideoFilters({
  channels, search, onSearchChange, channelFilter, onChannelChange, sortOptions, sortKey, onSortChange, viewMode, onViewModeChange, tier, onTierChange,
}: VideoFiltersProps) {
  return (
    <>
      <SearchField
        value={search}
        onChange={onSearchChange}
        placeholder="Search titles and tags"
        className="w-full lg:w-60"
      />
      {channels.length > 1 && <ChannelSelect channels={channels} value={channelFilter} onChange={onChannelChange} />}
      <TierSelect value={tier} onChange={onTierChange} />
      <SortSelect options={sortOptions} value={sortKey} onChange={onSortChange} />
      <LayoutToggle value={viewMode} onChange={onViewModeChange} />
    </>
  );
}
