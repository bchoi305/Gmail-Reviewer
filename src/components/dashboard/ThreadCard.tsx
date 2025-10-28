/**
 * ThreadCard component - Individual email thread card
 * The core UI element that displays email summaries
 */
import { Thread } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ReasonChip } from './ReasonChip';
import { ActionButtons } from './ActionButtons';
import { formatRelativeTime } from '@/utils/date';

interface ThreadCardProps {
  thread: Thread;
  onOpenInGmail: (threadId: string) => void;
  onMarkDone: (threadId: string) => void;
  onSnooze: (threadId: string) => void;
}

export function ThreadCard({
  thread,
  onOpenInGmail,
  onMarkDone,
  onSnooze,
}: ThreadCardProps) {
  return (
    <Card hover className="mb-6 border-l-4 border-l-transparent hover:border-l-blue-500 transition-all">
      <CardContent className="space-y-5 py-6">
        {/* Header: Subject, Badge, Time */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-3">
              <Badge variant={thread.priorityBucket}>
                {thread.priorityBucket}
              </Badge>
              {thread.needsAction && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-md">
                  <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  ACTION NEEDED
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 leading-tight mb-1">
              {thread.subject}
            </h3>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-base font-semibold text-gray-700 whitespace-nowrap">
              {formatRelativeTime(thread.lastMessageTs)}
            </div>
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
          </div>
        </div>

        {/* From */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-white px-4 py-3 rounded-lg border border-gray-200">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
            {thread.latestFrom.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="text-base font-bold text-gray-900">{thread.latestFrom}</div>
            <div className="text-sm text-gray-600">Sender</div>
          </div>
        </div>

        {/* Snippet */}
        <p className="text-base text-gray-700 leading-relaxed line-clamp-3 px-2">
          {thread.latestSnippet}
        </p>

        {/* Action Summary (if exists) */}
        {thread.actionSummary && (
          <div className="flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border-2 border-blue-300 shadow-md">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1">To Do</div>
              <span className="text-lg font-bold text-blue-900 leading-tight">
                {thread.actionSummary}
              </span>
            </div>
            {thread.deadlineHint && thread.deadlineHint !== 'no_urgency' && (
              <span className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-red-500 to-red-600 uppercase rounded-full shadow-lg">
                {thread.deadlineHint.replace('_', ' ')}
              </span>
            )}
          </div>
        )}

        {/* Reason Chip (Key differentiator!) */}
        {thread.reasonText && thread.priorityBucket !== 'normal' && thread.priorityBucket !== 'low' && (
          <ReasonChip reason={thread.reasonText} />
        )}

        {/* Action Buttons */}
        <ActionButtons
          threadId={thread.id}
          onOpenInGmail={onOpenInGmail}
          onMarkDone={onMarkDone}
          onSnooze={onSnooze}
        />
      </CardContent>
    </Card>
  );
}
