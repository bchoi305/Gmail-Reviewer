/**
 * Auth Service
 *
 * Handles authentication flow and token management
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface AuthTokens {
  token: string;
}

export class AuthService {
  /**
   * Get auth token from localStorage
   */
  static getToken(): string | null {
    if (typeof window === 'undefined') {
      return null;
    }
    return localStorage.getItem('auth_token');
  }

  /**
   * Set auth token in localStorage
   */
  static setToken(token: string): void {
    if (typeof window === 'undefined') {
      return;
    }
    localStorage.setItem('auth_token', token);
  }

  /**
   * Clear auth token from localStorage
   */
  static clearToken(): void {
    if (typeof window === 'undefined') {
      return;
    }
    localStorage.removeItem('auth_token');
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Start Google OAuth flow
   */
  static startGoogleAuth(): void {
    window.location.href = `${API_URL}/auth/google/start`;
  }

  /**
   * Logout user
   */
  static async logout(): Promise<void> {
    this.clearToken();
    window.location.href = '/';
  }

  /**
   * Handle OAuth callback (extract token from URL)
   */
  static handleOAuthCallback(): { success: boolean; error?: string } {
    if (typeof window === 'undefined') {
      return { success: false, error: 'Not in browser' };
    }

    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const error = params.get('error');

    if (error) {
      return { success: false, error };
    }

    if (token) {
      this.setToken(token);
      // Clean URL
      window.history.replaceState({}, document.title, '/');
      return { success: true };
    }

    return { success: false, error: 'No token in URL' };
  }

  /**
   * Get authorization headers for API calls
   */
  static getAuthHeaders(): HeadersInit {
    const token = this.getToken();
    if (!token) {
      return {};
    }
    return {
      Authorization: `Bearer ${token}`,
    };
  }
}
