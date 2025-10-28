/**
 * ActionButtons component - Actions for email threads
 * Open in Gmail, Mark Done, Snooze
 */
import { Button } from '@/components/ui/Button';

interface ActionButtonsProps {
  threadId: string;
  onOpenInGmail: (threadId: string) => void;
  onMarkDone: (threadId: string) => void;
  onSnooze: (threadId: string) => void;
}

export function ActionButtons({
  threadId,
  onOpenInGmail,
  onMarkDone,
  onSnooze,
}: ActionButtonsProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Button
        variant="primary"
        size="sm"
        onClick={() => onOpenInGmail(threadId)}
      >
        <svg
          className="w-4 h-4 mr-1.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
        Open in Gmail
      </Button>

      <Button
        variant="secondary"
        size="sm"
        onClick={() => onMarkDone(threadId)}
      >
        <svg
          className="w-4 h-4 mr-1.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        Mark Done
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onSnooze(threadId)}
      >
        <svg
          className="w-4 h-4 mr-1.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Snooze
      </Button>
    </div>
  );
}
