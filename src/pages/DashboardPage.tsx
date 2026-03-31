import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import MetroTileComponent from '../components/MetroTiles/MetroTileComponent';
import apiService from '../services/apiService';
import type { MetroTile } from '../types';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [stats, setStats] = useState({
    ordersOnHold: 0,
    ordersRunningLate: 0,
    myTasksDueToday: 0,
    overdueTasks: 0,
    allTasksDueToday: 0,
    allOverdueTasks: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const data = await apiService.getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [isAuthenticated, navigate]);

  // Define metro tiles
  const metroTiles: MetroTile[] = [
    {
      id: 'customers',
      title: 'Customers',
      icon: '👥',
      description: 'Manage customers',
      subLinks: [
        { title: 'New Customer', path: '/customers/new', icon: '➕' },
        { title: 'All Customers', path: '/customers', icon: '📋' },
      ],
    },
    {
      id: 'communications',
      title: 'Communications',
      icon: '📧',
      description: 'Send and view communications',
      subLinks: [
        { title: 'All', path: '/communications', icon: '📋' },
        { title: 'Sent Yesterday', path: '/communications/sent-yesterday', icon: '📤' },
        { title: 'Sent Today', path: '/communications/sent-today', icon: '✅' },
        { title: 'Unsent', path: '/communications/unsent', icon: '⏳' },
        { title: 'Failed', path: '/communications/failed', icon: '❌' },
      ],
    },
    {
      id: 'tracking',
      title: 'Tracking, Routes & Events',
      icon: '🗺️',
      description: 'View tracking information',
      subLinks: [
        { title: 'Tracking', path: '/tracking', icon: '📍' },
        { title: 'Routes', path: '/tracking/routes', icon: '🛣️' },
        { title: 'Events', path: '/tracking/events', icon: '📊' },
      ],
    },
    {
      id: 'orders',
      title: 'Orders',
      icon: '📦',
      description: 'Manage orders',
      subLinks: [
        { title: 'New Orders', path: '/orders/new', icon: '✨' },
        { title: 'All Orders', path: '/orders', icon: '📋' },
        { title: 'In Progress', path: '/orders/in-progress', icon: '⏳' },
        { title: 'On Hold', path: '/orders/on-hold', icon: '⏸️' },
        { title: 'Targeted Today', path: '/orders/targeted-today', icon: '🎯' },
        { title: 'Running Late', path: '/orders/running-late', icon: '🚨' },
        { title: 'Archived', path: '/orders/archived', icon: '📁' },
      ],
    },
    {
      id: 'payments',
      title: 'Payment Requests',
      icon: '💳',
      description: 'Payment request management',
      subLinks: [
        { title: 'All Requests', path: '/payments', icon: '📋' },
        { title: 'Failed', path: '/payments/failed', icon: '❌' },
        { title: 'Charged Back', path: '/payments/charged-back', icon: '⚠️' },
      ],
    },
    {
      id: 'billing',
      title: 'Billing',
      icon: '💰',
      description: 'Billing information',
    },
    {
      id: 'tasks',
      title: 'Tasks',
      icon: '✓',
      description: 'Task management',
      subLinks: [
        { title: 'All Tasks', path: '/tasks', icon: '📋' },
        { title: 'Current', path: '/tasks/current', icon: '⏳' },
        { title: 'Routed', path: '/tasks/routed', icon: '📍' },
        { title: 'Pending', path: '/tasks/pending', icon: '⏸️' },
        { title: 'Targeted Today', path: '/tasks/targeted-today', icon: '🎯' },
        { title: 'Targeted Tomorrow', path: '/tasks/targeted-tomorrow', icon: '📅' },
        { title: 'Overdue', path: '/tasks/overdue', icon: '⚠️' },
        { title: 'Map', path: '/tasks/map', icon: '🗺️' },
        { title: 'Run Sheets', path: '/tasks/run-sheets', icon: '📄' },
      ],
    },
    {
      id: 'administration',
      title: 'Administration',
      icon: '⚙️',
      description: 'System administration',
    },
    {
      id: 'schedules',
      title: 'Schedules',
      icon: '📅',
      description: 'Schedule management',
      subLinks: [
        { title: 'All Schedules', path: '/schedules', icon: '📋' },
        { title: 'Order Schedules', path: '/schedules/orders', icon: '📦' },
        { title: 'Payment Schedules', path: '/schedules/payments', icon: '💳' },
        { title: 'New Order Schedule', path: '/schedules/orders/new', icon: '✨' },
        { title: 'New Payment Schedule', path: '/schedules/payments/new', icon: '✨' },
      ],
    },
    {
      id: 'reports',
      title: 'Reports',
      icon: '📊',
      description: 'View reports',
      subLinks: [
        { title: 'Company Summary', path: '/reports/company-summary', icon: '🏢' },
        { title: 'Entity Performance', path: '/reports/entity-performance', icon: '📈' },
        { title: 'User Performance', path: '/reports/user-performance', icon: '👤' },
        { title: 'Advanced Reports', path: '/reports/advanced', icon: '🔍' },
      ],
    },
    {
      id: 'help',
      title: 'Help & Support',
      icon: '❓',
      description: 'Get help and support',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome,{' '}
              <span className="font-semibold">{user?.firstName} {user?.lastName}</span>
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-blue-600">{stats.ordersOnHold}</div>
              <div className="text-sm text-gray-600 mt-2">Orders On Hold</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-red-600">{stats.ordersRunningLate}</div>
              <div className="text-sm text-gray-600 mt-2">Running Late</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-green-600">{stats.myTasksDueToday}</div>
              <div className="text-sm text-gray-600 mt-2">My Tasks Due Today</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-orange-600">{stats.overdueTasks}</div>
              <div className="text-sm text-gray-600 mt-2">Overdue Tasks</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-purple-600">{stats.allTasksDueToday}</div>
              <div className="text-sm text-gray-600 mt-2">All Tasks Due Today</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-2xl font-bold text-pink-600">{stats.allOverdueTasks}</div>
              <div className="text-sm text-gray-600 mt-2">All Overdue Tasks</div>
            </div>
          </div>
        )}

        {/* Metro Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metroTiles.map((tile) => (
            <MetroTileComponent key={tile.id} tile={tile} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
