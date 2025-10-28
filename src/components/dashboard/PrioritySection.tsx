/**
 * PrioritySection component - Groups threads by priority level
 */
import { Thread, PriorityBucket } from '@/types';
import { ThreadCard } from './ThreadCard';

interface PrioritySectionProps {
  title: string;
  priorityLevel: PriorityBucket;
  threads: Thread[];
  onOpenInGmail: (threadId: string) => void;
  onMarkDone: (threadId: string) => void;
  onSnooze: (threadId: string) => void;
}

const priorityColors: Record<PriorityBucket, string> = {
  urgent: 'text-red-700 border-red-200',
  high: 'text-amber-700 border-amber-200',
  normal: 'text-blue-700 border-blue-200',
  low: 'text-gray-700 border-gray-200',
};

const priorityIcons: Record<PriorityBucket, JSX.Element> = {
  urgent: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm-1 14H9v-2h2v2zm0-4H9V7h2v5z" />
    </svg>
  ),
  high: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm-1 14H9v-2h2v2z" />
    </svg>
  ),
  normal: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  low: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

export function PrioritySection({
  title,
  priorityLevel,
  threads,
  onOpenInGmail,
  onMarkDone,
  onSnooze,
}: PrioritySectionProps) {
  if (threads.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      {/* Section Header */}
      <div className={`flex items-center gap-4 mb-6 pb-5 border-b-4 ${priorityColors[priorityLevel]} bg-gradient-to-r from-gray-50 to-white px-6 py-4 rounded-lg shadow-md`}>
        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br shadow-lg flex items-center justify-center ${priorityColors[priorityLevel]}`}>
          {priorityIcons[priorityLevel]}
        </div>
        <div className="flex-1">
          <h2 className={`text-3xl font-black ${priorityColors[priorityLevel]} uppercase tracking-tight`}>
            {title}
          </h2>
          <p className="text-sm text-gray-600 mt-1">Requiring your immediate attention</p>
        </div>
        <div className={`px-6 py-3 rounded-full shadow-lg ${priorityColors[priorityLevel]} bg-white border-3`}>
          <span className={`text-3xl font-black ${priorityColors[priorityLevel]}`}>
            {threads.length}
          </span>
          <span className={`ml-2 text-sm font-semibold ${priorityColors[priorityLevel]}`}>
            {threads.length === 1 ? 'email' : 'emails'}
          </span>
        </div>
      </div>

      {/* Thread Cards */}
      <div>
        {threads.map((thread) => (
          <ThreadCard
            key={thread.id}
            thread={thread}
            onOpenInGmail={onOpenInGmail}
            onMarkDone={onMarkDone}
            onSnooze={onSnooze}
          />
        ))}
      </div>
    </section>
  );
}
