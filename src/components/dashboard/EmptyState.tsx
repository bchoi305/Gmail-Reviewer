/**
 * EmptyState component - Shows when user has no urgent emails
 * "Nice, you're on top of everything!"
 */
import { Card, CardContent } from '@/components/ui/Card';

export function EmptyState() {
  return (
    <Card className="text-center py-16 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-2 border-green-300 shadow-2xl">
      <CardContent>
        <div className="flex flex-col items-center gap-6">
          <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
            <svg
              className="w-20 h-20 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-4">
              🎉 You&apos;re on top of everything!
            </h3>
            <p className="text-xl font-semibold text-gray-700 mb-2">
              No urgent emails need your attention right now.
            </p>
            <p className="text-lg text-gray-600">
              Take a well-deserved break or check back later.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
