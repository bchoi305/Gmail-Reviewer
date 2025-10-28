/**
 * AppLayout component - Main application wrapper
 */
import { Header } from './Header';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      <footer className="border-t-4 border-blue-500 bg-gradient-to-r from-white via-blue-50 to-white mt-20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-gray-900 mb-1">
                Gmail Reviewer
              </p>
              <p className="text-sm text-gray-600">
                Your executive triage brief - Prioritize smarter, not harder
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 text-base font-semibold text-gray-700 hover:text-blue-600 transition-colors border-2 border-gray-300 hover:border-blue-500 rounded-lg">
                ⚙️ Settings
              </button>
              <button className="px-4 py-2 text-base font-semibold text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all rounded-lg shadow-lg">
                🚪 Sign Out
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
