import React, { useState } from 'react';
import { Card, Alert } from '../components/Common';
import { useAuth } from '../context/AuthContext';
import { DashboardLayout } from '../layouts/DashboardLayout';
import MenuManager from '../components/MenuManager';
import OrderManager from '../components/OrderManager';
import Analytics from '../components/Analytics';
import CustomerManagement from '../components/CustomerManagement';
import WhatsAppIntegration from '../components/WhatsAppIntegration';
import Settings from '../components/Settings';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ section: initialSection = 'dashboard' }) => {
  const { restaurant } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(initialSection);

  const menuItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'orders', label: '📦 Orders', icon: '📦' },
    { id: 'menu', label: '🍽️ Menu', icon: '🍽️' },
    { id: 'customers', label: '👥 Customers', icon: '👥' },
    { id: 'analytics', label: '📈 Analytics', icon: '📈' },
    { id: 'whatsapp', label: '📱 WhatsApp', icon: '📱' },
    { id: 'settings', label: '⚙️ Settings', icon: '⚙️' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardContent />;
      case 'orders':
        return <OrderManager />;
      case 'menu':
        return <MenuManager />;
      case 'customers':
        return <CustomerManagement />;
      case 'analytics':
        return <Analytics />;
      case 'whatsapp':
        return <WhatsAppIntegration />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardContent />;
    }
  };

  const handleMenuItemClick = (id) => {
    setActiveSection(id);
    navigate(`/dashboard?tab=${id}`);
  };

  return (
    <DashboardLayout
      active={activeSection}
      onMenuItemClick={handleMenuItemClick}
      menuItems={menuItems}
    >
      {renderContent()}
    </DashboardLayout>
  );
};

const DashboardContent = () => {
  const { data: stats, isLoading } = require('../hooks/useApi').useDashboardStats();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome to OrderBot Dashboard</h1>

      <Alert
        type="success"
        message="✅ Your WhatsApp ordering system is ready! Share the QR code to start receiving orders."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <h3 className="text-sm text-gray-600">Today's Orders</h3>
          <p className="text-3xl font-bold text-green-600">{stats?.today?.orders || 0}</p>
        </Card>
        <Card>
          <h3 className="text-sm text-gray-600">Today's Revenue</h3>
          <p className="text-3xl font-bold text-green-600">
            ${(stats?.today?.revenue || 0).toFixed(2)}
          </p>
        </Card>
        <Card>
          <h3 className="text-sm text-gray-600">Total Customers</h3>
          <p className="text-3xl font-bold text-blue-600">{stats?.totalCustomers || 0}</p>
        </Card>
        <Card>
          <h3 className="text-sm text-gray-600">7-Day Orders</h3>
          <p className="text-3xl font-bold text-purple-600">{stats?.sevenDays?.orders || 0}</p>
        </Card>
      </div>

      {/* Recent Orders */}
      {stats?.recentOrders && stats.recentOrders.length > 0 && (
        <Card>
          <h2 className="text-2xl font-semibold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {stats.recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex justify-between items-center pb-3 border-b last:border-b-0"
              >
                <div>
                  <p className="font-semibold">
                    {order.customer?.name || order.customerPhone}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.orderItems.length} items
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${order.totalPrice.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
