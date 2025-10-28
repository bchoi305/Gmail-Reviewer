# Services Module

API client layer for communicating with the backend.

## API Services

### `api.ts` - Base API Client
Axios/fetch wrapper with:
- Base URL configuration
- JWT token injection
- Error handling
- Request/response interceptors

```typescript
class ApiClient {
  private baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  async get<T>(path: string): Promise<T> {
    const token = getAuthToken();
    const response = await fetch(`${this.baseURL}${path}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error('API request failed');
    return response.json();
  }

  // post, put, delete methods...
}

export const api = new ApiClient();
```

### `inbox.service.ts`
Inbox-related API calls.

```typescript
export const inboxService = {
  refreshInbox: () => api.post<InboxRefreshResponse>('/api/refreshInbox'),
  getTodaySummary: () => api.get<TodaySummaryResponse>('/api/summary/today'),
  getThreads: (filters?: ThreadFilters) => api.get<Thread[]>('/api/threads', { params: filters }),
  updateThreadStatus: (id: string, status: ThreadStatus) =>
    api.patch(`/api/messages/${id}/status`, { status }),
};
```

### `auth.service.ts`
Authentication API calls.

```typescript
export const authService = {
  getAuthUrl: () => api.get<{ url: string }>('/auth/google/start'),
  handleCallback: (code: string) => api.post<{ token: string, user: User }>('/auth/google/callback', { code }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get<User>('/api/user'),
};
```

### `settings.service.ts`
Settings and user preferences.

```typescript
export const settingsService = {
  getVIPs: () => api.get<VIPSender[]>('/api/settings/vips'),
  addVIP: (email: string) => api.post('/api/settings/vips', { email }),
  removeVIP: (email: string) => api.delete(`/api/settings/vips/${email}`),
  purgeData: () => api.post('/api/settings/purge'),
  disconnectAccount: () => api.post('/api/settings/disconnect'),
};
```

### `messages.service.ts`
Message detail operations.

```typescript
export const messagesService = {
  getThreadDetail: (id: string) => api.get<Thread>(`/api/messages/${id}`),
  openInGmail: (id: string) => {
    // Opens Gmail in new tab
    window.open(`https://mail.google.com/mail/u/0/#all/${id}`, '_blank');
  },
};
```

## Error Handling

Services should throw typed errors:

```typescript
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
```

## Usage in Components

```typescript
import { inboxService } from '@/services/inbox.service';

async function refreshData() {
  try {
    const result = await inboxService.refreshInbox();
    console.log(`Processed ${result.threadsProcessed} threads`);
  } catch (error) {
    if (error instanceof ApiError) {
      showError(error.message);
    }
  }
}
```
