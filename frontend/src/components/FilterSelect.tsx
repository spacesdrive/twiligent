import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export interface FilterChoice {
  value: string;
  label: string;
}

export interface FilterSelectProps {
  // names the dropdown for screen readers, since a filter bar has no visible labels
  label: string;
  choices: readonly FilterChoice[];
  value: string;
  onChange: (value: string) => void;
  size?: 'sm' | 'default';
  className?: string;
}

// the one filter dropdown for every filter bar and table; the panel sizes itself to the longest choice
export default function FilterSelect({ label, choices, value, onChange, size, className }: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={next => { if (next) onChange(next as string); }} items={[...choices]}>
      <SelectTrigger size={size} className={className} aria-label={label}><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {choices.map(choice => <SelectItem key={choice.value} value={choice.value}>{choice.label}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
