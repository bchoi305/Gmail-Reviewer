/**
 * TodayView component - The "money page"
 * Main dashboard that shows prioritized emails
 */
'use client';

import { TodaySummaryResponse } from '@/types';
import { PrioritySection } from './PrioritySection';
import { EmptyState } from './EmptyState';
import { useState } from 'react';

interface TodayViewProps {
  summary: TodaySummaryResponse;
}

export function TodayView({ summary }: TodayViewProps) {
  // In Milestone 0, these are just console logs
  // In Milestone 1+, these will call API services
  const handleOpenInGmail = (threadId: string) => {
    console.log('Open in Gmail:', threadId);
    // Future: window.open(`https://mail.google.com/mail/u/0/#all/${threadId}`, '_blank');
  };

  const handleMarkDone = (threadId: string) => {
    console.log('Mark done:', threadId);
    // Future: Call API to update thread status to 'done'
  };

  const handleSnooze = (threadId: string) => {
    console.log('Snooze:', threadId);
    // Future: Call API to update thread status to 'snoozed'
  };

  const hasAnyEmails =
    summary.urgent.length > 0 ||
    summary.high.length > 0 ||
    summary.normal.length > 0;

  if (!hasAnyEmails && summary.lowCount === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-8">
      {/* Urgent Section */}
      <PrioritySection
        title="Urgent"
        priorityLevel="urgent"
        threads={summary.urgent}
        onOpenInGmail={handleOpenInGmail}
        onMarkDone={handleMarkDone}
        onSnooze={handleSnooze}
      />

      {/* High Priority Section */}
      <PrioritySection
        title="High Priority"
        priorityLevel="high"
        threads={summary.high}
        onOpenInGmail={handleOpenInGmail}
        onMarkDone={handleMarkDone}
        onSnooze={handleSnooze}
      />

      {/* Normal Priority Section */}
      <PrioritySection
        title="Normal"
        priorityLevel="normal"
        threads={summary.normal}
        onOpenInGmail={handleOpenInGmail}
        onMarkDone={handleMarkDone}
        onSnooze={handleSnooze}
      />

      {/* Low Priority Count */}
      {summary.lowCount > 0 && (
        <div className="text-center py-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border-2 border-gray-200 shadow-md">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
              <svg className="w-7 h-7 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <p className="text-xl font-bold text-gray-700 mb-2">
            {summary.lowCount} low-priority emails hidden
          </p>
          <button className="px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 rounded-xl shadow-lg transition-all">
            📋 Show All Emails
          </button>
        </div>
      )}
    </div>
  );
}
