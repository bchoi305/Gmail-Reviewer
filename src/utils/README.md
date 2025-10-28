# Utils Module

Frontend utility functions.

## Utilities

### `date.ts`
Date formatting and manipulation.

```typescript
export function formatDate(date: string | Date): string {
  // "Oct 26, 2023"
}

export function formatTime(date: string | Date): string {
  // "2:30 PM"
}

export function formatRelativeTime(date: string | Date): string {
  // "2 hours ago", "3 days ago", "just now"
}

export function isToday(date: string | Date): boolean {
  // Check if date is today
}
```

### `priority.ts`
Priority badge helpers.

```typescript
export function getPriorityColor(bucket: PriorityBucket): string {
  // Returns Tailwind color class: 'red-500', 'amber-500', etc.
}

export function getPriorityIcon(bucket: PriorityBucket): string {
  // Returns icon name for priority level
}

export function sortByPriority(threads: Thread[]): Thread[] {
  // Sorts threads by priority score descending
}
```

### `text.ts`
Text formatting utilities.

```typescript
export function truncate(text: string, maxLength: number): string {
  // Smart truncation at word boundaries
}

export function highlightSearch(text: string, query: string): string {
  // Wraps search matches in <mark> tags
}

export function sanitizeHtml(html: string): string {
  // Sanitizes HTML from email bodies (use DOMPurify)
}
```

### `storage.ts`
Local storage helpers.

```typescript
export const storage = {
  get: <T>(key: string): T | null => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },

  set: <T>(key: string, value: T): void => {
    localStorage.setItem(key, JSON.stringify(value));
  },

  remove: (key: string): void => {
    localStorage.removeItem(key);
  },

  clear: (): void => {
    localStorage.clear();
  },
};
```

### `validation.ts`
Form validation helpers.

```typescript
export function isValidEmail(email: string): boolean {
  // Email regex validation
}

export function validateThreadFilters(filters: ThreadFilters): string[] {
  // Returns array of validation errors
}
```

### `url.ts`
URL and routing helpers.

```typescript
export function buildGmailUrl(threadId: string): string {
  return `https://mail.google.com/mail/u/0/#all/${threadId}`;
}

export function getQueryParams(): Record<string, string> {
  // Parse URL query parameters
}
```

### `cn.ts`
Classname utility (clsx + tailwind-merge).

```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Utility Principles

- Pure functions only
- No side effects
- Well-tested
- Clear, descriptive names
- TypeScript strict mode
