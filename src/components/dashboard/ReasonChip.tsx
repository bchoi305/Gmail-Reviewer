/**
 * ReasonChip component - Shows WHY an email is urgent
 * This is the key differentiator that builds trust
 */
import { cn } from '@/utils/cn';

interface ReasonChipProps {
  reason: string;
  className?: string;
}

export function ReasonChip({ reason, className }: ReasonChipProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-4 px-6 py-5 rounded-xl bg-gradient-to-r from-amber-50 via-amber-100 to-orange-50 border-2 border-amber-300 shadow-lg',
        className
      )}
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0 shadow-md animate-pulse">
        <svg
          className="w-7 h-7 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <div className="flex-1">
        <div className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">⚡ Priority Explanation</div>
        <p className="text-base text-amber-900 leading-relaxed font-medium">
          {reason}
        </p>
      </div>
    </div>
  );
}
