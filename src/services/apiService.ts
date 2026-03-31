import type { LoginRequest, LoginResponse } from '../types';
import { getStoredToken } from '../utils/sessionStateParser';

const API_BASE_URL = import.meta.env.VITE_PDM_API;
const ADMIN_API_BASE_URL = import.meta.env.VITE_PDM_ADMIN_API;

class ApiService {
  private baseUrl: string;
  private adminBaseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL || 'http://localhost:3000/api';
    this.adminBaseUrl = ADMIN_API_BASE_URL || 'http://localhost:3001/api';
  }

  /**
   * Makes a generic API request
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    isAdmin: boolean = false
  ): Promise<T> {
    const url = `${isAdmin ? this.adminBaseUrl : this.baseUrl}${endpoint}`;
    const token = getStoredToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (options.headers) {
      Object.assign(headers, options.headers);
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `API error: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Authenticate user with email and password
   */
  async authenticate(request: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>(
      '/auth/authenticate',
      {
        method: 'POST',
        body: JSON.stringify({
          companyId: request.companyId,
          userName: request.emailAddress,
          password: request.password,
        }),
      }
    );
  }

  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<any> {
    return this.request('/dashboard/stats', { method: 'GET' });
  }

  // Customers Service
  async getCustomers(): Promise<any> {
    return this.request('/customers', { method: 'GET' });
  }

  async createCustomer(data: any): Promise<any> {
    return this.request('/customers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Communications Service
  async getCommunications(): Promise<any> {
    return this.request('/communications', { method: 'GET' });
  }

  async getSentCommunications(): Promise<any> {
    return this.request('/communications/sent', { method: 'GET' });
  }

  async getUnsentCommunications(): Promise<any> {
    return this.request('/communications/unsent', { method: 'GET' });
  }

  async getFailedCommunications(): Promise<any> {
    return this.request('/communications/failed', { method: 'GET' });
  }

  // Orders Service
  async getOrders(): Promise<any> {
    return this.request('/orders', { method: 'GET' });
  }

  async getNewOrders(): Promise<any> {
    return this.request('/orders/new', { method: 'GET' });
  }

  async getOrdersInProgress(): Promise<any> {
    return this.request('/orders/in-progress', { method: 'GET' });
  }

  async getOrdersOnHold(): Promise<any> {
    return this.request('/orders/on-hold', { method: 'GET' });
  }

  async getRunningLateOrders(): Promise<any> {
    return this.request('/orders/running-late', { method: 'GET' });
  }

  // Tasks Service
  async getTasks(): Promise<any> {
    return this.request('/tasks', { method: 'GET' });
  }

  async getCurrentTasks(): Promise<any> {
    return this.request('/tasks/current', { method: 'GET' });
  }

  async getOverdueTasks(): Promise<any> {
    return this.request('/tasks/overdue', { method: 'GET' });
  }

  async getTasksDueToday(): Promise<any> {
    return this.request('/tasks/due-today', { method: 'GET' });
  }

  // Payment Requests Service
  async getPaymentRequests(): Promise<any> {
    return this.request('/payment-requests', { method: 'GET' });
  }

  async getFailedPaymentRequests(): Promise<any> {
    return this.request('/payment-requests/failed', { method: 'GET' });
  }

  async getChargedBackRequests(): Promise<any> {
    return this.request('/payment-requests/charged-back', { method: 'GET' });
  }

  // Tracking Service
  async getTracking(): Promise<any> {
    return this.request('/tracking', { method: 'GET' });
  }

  async getRoutes(): Promise<any> {
    return this.request('/tracking/routes', { method: 'GET' });
  }

  async getEvents(): Promise<any> {
    return this.request('/tracking/events', { method: 'GET' });
  }

  // Schedules Service
  async getSchedules(): Promise<any> {
    return this.request('/schedules', { method: 'GET' });
  }

  async getOrderSchedules(): Promise<any> {
    return this.request('/schedules/orders', { method: 'GET' });
  }

  // Reports Service
  async getReports(): Promise<any> {
    return this.request('/reports', { method: 'GET' });
  }

  async getCompanySummaryReport(): Promise<any> {
    return this.request('/reports/company-summary', { method: 'GET' });
  }

  async getEntityPerformanceReport(): Promise<any> {
    return this.request('/reports/entity-performance', { method: 'GET' });
  }

  async getUserPerformanceReport(): Promise<any> {
    return this.request('/reports/user-performance', { method: 'GET' });
  }

  // Billing Service
  async getBilling(): Promise<any> {
    return this.request('/billing', { method: 'GET' });
  }

  // Administration Service
  async getAdministration(): Promise<any> {
    return this.request('/administration', { method: 'GET' }, true);
  }
}

export const apiService = new ApiService();
export default apiService;
