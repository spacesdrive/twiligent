import { Link } from 'react-router-dom';
import { Bookmark, Add, Send } from '@/components/icons';
import { Button } from '@/components/ui/button';

// only actions start here; the library pages are already one click away in the sidebar
const QUICK_ACTIONS = [
  { to: '/publish',         label: 'Instagram publishing', icon: Send },
  { to: '/accounts?add=1',  label: 'Add account',   icon: Add },
  { to: '/tracked-content', label: 'Track content', icon: Bookmark },
];

export default function QuickActions() {
  return (
    <nav aria-label="Quick actions">
      <ul className="flex flex-wrap gap-2">
        {QUICK_ACTIONS.map(action => {
          const Icon = action.icon;
          return (
            <li key={action.to}>
              <Button variant="outline" render={<Link to={action.to} />}>
                <Icon data-icon="inline-start" />
                {action.label}
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
