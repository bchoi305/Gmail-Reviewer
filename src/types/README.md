# Types Module

TypeScript type definitions for the frontend.

## Type Organization

### `index.ts`
Re-exports shared types from `/shared/types/` and adds frontend-specific types.

```typescript
// Re-export shared types
export * from '../../../shared/types';

// Frontend-specific types
export interface ThreadFilters {
  priority?: PriorityBucket[];
  status?: ThreadStatus[];
  hasAction?: boolean;
  needsReply?: boolean;
  search?: string;
}

export interface PaginationParams {
  page: number;
  perPage: number;
}

export interface SortParams {
  field: 'date' | 'priority' | 'sender';
  direction: 'asc' | 'desc';
}
```

### `ui.types.ts`
UI component prop types.

```typescript
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type BadgeVariant = 'urgent' | 'high' | 'normal' | 'low';
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
```

### `state.types.ts`
Application state types (for Zustand stores).

```typescript
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
}

export interface ThreadsState {
  threads: Thread[];
  filters: ThreadFilters;
  setThreads: (threads: Thread[]) => void;
  setFilters: (filters: ThreadFilters) => void;
  updateThread: (id: string, updates: Partial<Thread>) => void;
}
```

## Type Safety Best Practices

- Always use shared types for domain models
- Define explicit prop interfaces for components
- Use discriminated unions for variants
- Avoid `any` - use `unknown` if type is truly unknown
- Use Zod for runtime validation of API responses
