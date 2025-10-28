/**
 * Home page - Today View dashboard
 * Route: /
 */
'use client';

import { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { TodayView } from '@/components/dashboard/TodayView';
import { useAuth } from '@/contexts/AuthContext';
import { InboxService } from '@/services/inbox.service';
import type { TodaySummaryResponse } from '../../../shared/types';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const [summary, setSummary] = useState<TodaySummaryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load summary when authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      loadSummary();
    }
  }, [isAuthenticated, authLoading]);

  const loadSummary = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await InboxService.getTodaySummary();
      setSummary(data);
    } catch (err) {
      console.error('Error loading summary:', err);
      setError('Failed to load inbox. Please try refreshing.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      setError(null);
      await InboxService.refreshInbox();
      await loadSummary();
    } catch (err) {
      console.error('Error refreshing inbox:', err);
      setError('Failed to refresh inbox. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Show loading state during auth check
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <Spinner size="large" />
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full border-2 border-blue-200">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-14 h-14 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-black text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Gmail Reviewer
          </h1>
          <p className="text-lg text-center text-gray-700 mb-8 font-medium">
            Your intelligent email triage assistant. Sign in to get started.
          </p>
          <Button onClick={login} variant="primary" className="w-full text-lg py-4">
            Sign in with Google
          </Button>
        </div>
      </div>
    );
  }

  // Show loading state when fetching data
  if (loading && !summary) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Spinner size="large" />
        </div>
      </AppLayout>
    );
  }

  // Show error state
  if (error) {
    return (
      <AppLayout>
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-8">
          <p className="text-red-800 font-semibold">{error}</p>
          <Button onClick={loadSummary} variant="primary" className="mt-4">
            Try Again
          </Button>
        </div>
      </AppLayout>
    );
  }

  // Show empty state if no summary
  if (!summary) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-xl text-gray-600 mb-6">No emails loaded yet.</p>
          <Button onClick={handleRefresh} variant="primary">
            Refresh Inbox
          </Button>
        </div>
      </AppLayout>
    );
  }

  const totalEmails = summary.urgent.length + summary.high.length + summary.normal.length + summary.lowCount;

  return (
    <AppLayout>
      <div className="mb-10 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-blue-200 shadow-xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-2">
              What needs your attention today?
            </h2>
            <p className="text-lg font-semibold text-gray-700">
              📊 Showing your most important emails, intelligently prioritized and explained
            </p>
          </div>
          <Button onClick={handleRefresh} variant="primary" disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </Button>
        </div>
        <div className="flex gap-3 mt-6">
          <div className="flex-1 bg-white rounded-lg px-4 py-3 border border-blue-200 shadow-md">
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wide">Total Emails</div>
            <div className="text-2xl font-black text-gray-900">{totalEmails}</div>
          </div>
          <div className="flex-1 bg-white rounded-lg px-4 py-3 border border-red-200 shadow-md">
            <div className="text-xs font-bold text-red-600 uppercase tracking-wide">Urgent</div>
            <div className="text-2xl font-black text-red-600">{summary.urgent.length}</div>
          </div>
          <div className="flex-1 bg-white rounded-lg px-4 py-3 border border-amber-200 shadow-md">
            <div className="text-xs font-bold text-amber-600 uppercase tracking-wide">High Priority</div>
            <div className="text-2xl font-black text-amber-600">{summary.high.length}</div>
          </div>
        </div>
      </div>

      <TodayView summary={summary} />
    </AppLayout>
  );
}
