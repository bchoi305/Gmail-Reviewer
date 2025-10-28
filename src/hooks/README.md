# Hooks Module

Custom React hooks for shared logic.

## Custom Hooks

### `useAuth.ts`
Manages authentication state.

```typescript
export function useAuth() {
  return {
    user: User | null,
    isLoading: boolean,
    login: () => void,
    logout: () => void,
    refreshTokens: () => Promise<void>,
  };
}
```

### `useThreads.ts`
Manages thread data fetching and state.

```typescript
export function useThreads(filters?: ThreadFilters) {
  return {
    threads: Thread[],
    isLoading: boolean,
    error: Error | null,
    refresh: () => Promise<void>,
    updateStatus: (id: string, status: ThreadStatus) => Promise<void>,
  };
}
```

### `useTodaySummary.ts`
Fetches today's prioritized summary.

```typescript
export function useTodaySummary() {
  return {
    urgent: Thread[],
    high: Thread[],
    normal: Thread[],
    lowCount: number,
    isLoading: boolean,
    refresh: () => Promise<void>,
  };
}
```

### `useVIPSenders.ts`
Manages VIP sender list.

```typescript
export function useVIPSenders() {
  return {
    vips: VIPSender[],
    addVIP: (email: string) => Promise<void>,
    removeVIP: (email: string) => Promise<void>,
    refresh: () => Promise<void>,
  };
}
```

### `useInboxRefresh.ts`
Triggers inbox refresh from Gmail.

```typescript
export function useInboxRefresh() {
  return {
    refresh: () => Promise<InboxRefreshResponse>,
    isRefreshing: boolean,
    lastRefreshed: Date | null,
  };
}
```

### `useDebounce.ts`
Generic debounce hook for search/filter inputs.

```typescript
export function useDebounce<T>(value: T, delay: number): T {
  // Returns debounced value
}
```

### `useLocalStorage.ts`
Persist state to localStorage.

```typescript
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Returns [value, setValue] like useState
}
```

## Hook Patterns

- Hooks should be pure and reusable
- Use Zustand or Context for global state
- Handle loading, error states internally
- Return consistent interface shape
- Use TypeScript for return type safety
