/**
 * Frontend TypeScript types
 * Re-exports shared types and adds frontend-specific types
 */

// Re-export all shared types
export * from '../../../shared/types';

// Frontend-specific types

export interface ThreadFilters {
  priority?: ('urgent' | 'high' | 'normal' | 'low')[];
  status?: ('open' | 'snoozed' | 'done')[];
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

// UI component types
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type BadgeVariant = 'urgent' | 'high' | 'normal' | 'low';
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
