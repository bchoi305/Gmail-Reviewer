# Components Module

React components organized by feature and hierarchy.

## Directory Structure

```
components/
├── layout/          # Layout components (Header, Sidebar, Footer)
├── dashboard/       # Today View components
├── inbox/           # Full Inbox Review components
├── insights/        # Insights/Trends components (v2)
├── settings/        # Settings page components
├── ui/              # Reusable UI primitives (Button, Card, Badge, etc.)
└── shared/          # Shared feature components
```

## Component Organization

### `layout/`
- `AppLayout.tsx` - Main app wrapper with header/nav
- `Header.tsx` - Top navigation, user menu
- `Sidebar.tsx` - Navigation sidebar (if needed)

### `dashboard/` - "The Money Page"
- `TodayView.tsx` - Main dashboard container
- `PrioritySection.tsx` - Section for Urgent/High/Normal
- `ThreadCard.tsx` - Individual email card with priority badge
- `ReasonChip.tsx` - "Why this is urgent" explanation chip
- `ActionButtons.tsx` - Open in Gmail, Mark Done, Snooze buttons
- `EmptyState.tsx` - "You're on top of everything" message

### `inbox/`
- `InboxView.tsx` - Full inbox container
- `ThreadList.tsx` - Paginated thread list
- `FilterBar.tsx` - Priority, sender, task filters
- `SearchBar.tsx` - Client-side search
- `ThreadDrawer.tsx` - Slide-in detail panel

### `settings/`
- `SettingsView.tsx` - Main settings container
- `VIPManager.tsx` - Edit VIP senders list
- `DataControls.tsx` - Disconnect & purge buttons
- `Preferences.tsx` - Include marketing emails toggle

### `ui/` - Design System Components
- `Button.tsx` - Primary, secondary, danger variants
- `Card.tsx` - Container with shadow/rounded corners
- `Badge.tsx` - Priority badges (red=urgent, amber=high, etc.)
- `Spinner.tsx` - Loading indicator
- `Modal.tsx` - Dialog/modal wrapper
- `Input.tsx` - Form inputs
- `Select.tsx` - Dropdowns

### `shared/`
- `EmailPreview.tsx` - Email preview component
- `DateDisplay.tsx` - Formatted date/time
- `ErrorBoundary.tsx` - Error handling wrapper

## Component Patterns

### File Structure
Each component should follow this pattern:

```typescript
// ThreadCard.tsx
import { Thread } from '@/types';
import { Badge } from '@/components/ui/Badge';
import styles from './ThreadCard.module.css'; // or use Tailwind

interface ThreadCardProps {
  thread: Thread;
  onMarkDone: (id: string) => void;
  onSnooze: (id: string) => void;
  onOpenInGmail: (id: string) => void;
}

export function ThreadCard({ thread, onMarkDone, onSnooze, onOpenInGmail }: ThreadCardProps) {
  // Component logic
  return (
    <div className="thread-card">
      {/* Component JSX */}
    </div>
  );
}
```

### Principles
- One component per file
- Props interface defined with TypeScript
- Event handlers passed as props (don't call services directly)
- Use shared types from `@/types`
- Keep components focused and composable
