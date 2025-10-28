/**
 * Inbox Service
 * Handles API calls for inbox operations
 */

import { AuthService } from './auth.service';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export class InboxService {
  /**
   * Refresh inbox from Gmail
   */
  static async refreshInbox(): Promise<any> {
    const response = await fetch(`${API_URL}/api/refreshInbox`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...AuthService.getAuthHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to refresh inbox');
    }

    return response.json();
  }

  /**
   * Get today's summary
   */
  static async getTodaySummary(): Promise<any> {
    const response = await fetch(`${API_URL}/api/summary/today`, {
      method: 'GET',
      headers: {
        ...AuthService.getAuthHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get summary');
    }

    return response.json();
  }

  /**
   * Get thread by ID
   */
  static async getThread(threadId: string): Promise<any> {
    const response = await fetch(`${API_URL}/api/messages/${threadId}`, {
      method: 'GET',
      headers: {
        ...AuthService.getAuthHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get thread');
    }

    return response.json();
  }

  /**
   * Update thread status
   */
  static async updateThreadStatus(threadId: string, status: string): Promise<any> {
    const response = await fetch(`${API_URL}/api/messages/${threadId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...AuthService.getAuthHeaders(),
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error('Failed to update status');
    }

    return response.json();
  }

  /**
   * Update thread priority (provides feedback for learning)
   */
  static async updateThreadPriority(threadId: string, newPriority: string): Promise<any> {
    const response = await fetch(`${API_URL}/api/messages/${threadId}/priority`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...AuthService.getAuthHeaders(),
      },
      body: JSON.stringify({ newPriority }),
    });

    if (!response.ok) {
      throw new Error('Failed to update priority');
    }

    return response.json();
  }

  /**
   * Get user's learned priority rules
   */
  static async getPriorityRules(): Promise<any> {
    const response = await fetch(`${API_URL}/api/priority-rules`, {
      method: 'GET',
      headers: {
        ...AuthService.getAuthHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get priority rules');
    }

    return response.json();
  }

  /**
   * Delete a learned priority rule
   */
  static async deletePriorityRule(ruleId: number): Promise<any> {
    const response = await fetch(`${API_URL}/api/priority-rules/${ruleId}`, {
      method: 'DELETE',
      headers: {
        ...AuthService.getAuthHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete priority rule');
    }

    return response.json();
  }
}
