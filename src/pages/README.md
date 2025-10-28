# Pages Module

Next.js pages using App Router.

## Page Structure

```
app/
├── layout.tsx           # Root layout with providers
├── page.tsx             # Home/Today View (default route)
├── inbox/
│   └── page.tsx         # Full inbox review (/inbox)
├── insights/
│   └── page.tsx         # Insights & trends (/insights) - v2
├── settings/
│   └── page.tsx         # Settings page (/settings)
├── auth/
│   └── callback/
│       └── page.tsx     # OAuth callback handler (/auth/callback)
└── api/
    └── (backend proxies if needed)
```

## Page Responsibilities

### `layout.tsx` - Root Layout
- Wraps all pages
- Provides global providers (auth, theme, state)
- Includes AppLayout component
- Sets up fonts, metadata

```typescript
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ThemeProvider>
            <AppLayout>{children}</AppLayout>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
```

### `page.tsx` - Today View (Home)
- Default route (`/`)
- Fetches today's summary on load
- Renders `TodayView` component
- Shows loading states

### `inbox/page.tsx` - Full Inbox
- Route: `/inbox`
- Paginated thread list
- Filters and search
- Renders `InboxView` component

### `settings/page.tsx` - Settings
- Route: `/settings`
- VIP management
- Data purge
- Preferences
- Renders `SettingsView` component

### `auth/callback/page.tsx` - OAuth Callback
- Route: `/auth/callback`
- Receives OAuth code from Google
- Exchanges for tokens
- Redirects to dashboard

## Data Fetching

Use Next.js patterns:
- Server Components for initial data (where applicable)
- Client Components with `useEffect` + API calls for interactive pages
- Loading states with `loading.tsx`
- Error states with `error.tsx`

## Authentication

Protected routes should check auth status:

```typescript
'use client';
import { useAuth } from '@/hooks/useAuth';
import { redirect } from 'next/navigation';

export default function ProtectedPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <Spinner />;
  if (!user) redirect('/auth/login');

  return <div>Protected content</div>;
}
```
