'use client';

import React, { useState } from 'react';

interface PrioritySelectorProps {
  currentPriority: 'urgent' | 'high' | 'normal' | 'low';
  threadId: string;
  onPriorityChange: (threadId: string, newPriority: string) => Promise<void>;
}

const priorityConfig = {
  urgent: { label: 'Urgent', color: 'bg-red-500', textColor: 'text-red-700' },
  high: { label: 'High', color: 'bg-orange-500', textColor: 'text-orange-700' },
  normal: { label: 'Normal', color: 'bg-blue-500', textColor: 'text-blue-700' },
  low: { label: 'Low', color: 'bg-gray-500', textColor: 'text-gray-700' },
};

export function PrioritySelector({ currentPriority, threadId, onPriorityChange }: PrioritySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handlePrioritySelect = async (newPriority: string) => {
    if (newPriority === currentPriority) {
      setIsOpen(false);
      return;
    }

    setIsUpdating(true);
    try {
      await onPriorityChange(threadId, newPriority);
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to update priority:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const current = priorityConfig[currentPriority];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isUpdating}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${current.textColor} bg-opacity-10 hover:bg-opacity-20 transition-colors ${
          isUpdating ? 'opacity-50 cursor-wait' : ''
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${current.color}`}></span>
        {current.label}
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 mt-1 w-32 bg-white rounded-md shadow-lg z-20 border border-gray-200">
            <div className="py-1">
              {Object.entries(priorityConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => handlePrioritySelect(key)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 ${
                    key === currentPriority ? 'bg-gray-50' : ''
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${config.color}`}></span>
                  {config.label}
                  {key === currentPriority && (
                    <svg className="w-4 h-4 ml-auto text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-200 px-3 py-2 text-xs text-gray-500">
              System learns from your changes
            </div>
          </div>
        </>
      )}
    </div>
  );
}
