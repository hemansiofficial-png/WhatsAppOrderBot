import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, Loading, Badge } from './Common';
import {
  useDashboardStats,
  useDailyAnalytics,
  useTopSellingItems,
  useRevenueStats,
} from '../hooks/useApi';
import { formatCurrency } from '../utils/helpers';
import { TrendingUp, ShoppingCart, Users, DollarSign } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, change }) => (
  <Card className="flex items-start space-x-4">
    <div className="p-3 rounded-lg bg-green-100">
      <Icon className="w-6 h-6 text-green-600" />
    </div>
    <div className="flex-1">
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
      {change && (
        <p className="text-sm text-green-600">
          <TrendingUp className="w-4 h-4 inline mr-1" />
          {change}
        </p>
      )}
    </div>
  </Card>
);

export const Analytics = () => {
  const { data: dashStats, isLoading: statsLoading } = useDashboardStats();
  const { data: dailyData, isLoading: dailyLoading } = useDailyAnalytics(30);
  const { data: topItems, isLoading: itemsLoading } = useTopSellingItems(5);
  const { data: revenueStats, isLoading: revenueLoading } = useRevenueStats(30);

  if (statsLoading || dailyLoading || itemsLoading || revenueLoading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Analytics & Reports</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={ShoppingCart}
          label="Today's Orders"
          value={dashStats?.today?.orders || 0}
        />
        <StatCard
          icon={DollarSign}
          label="Today's Revenue"
          value={formatCurrency(dashStats?.today?.revenue || 0)}
        />
        <StatCard
          icon={ShoppingCart}
          label="7-Day Orders"
          value={dashStats?.sevenDays?.orders || 0}
        />
        <StatCard
          icon={Users}
          label="Total Customers"
          value={dashStats?.totalCustomers || 0}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Revenue Trend (30 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                labelFormatter={(date) => new Date(date).toLocaleDateString()}
              />
              <Line
                type="monotone"
                dataKey="totalRevenue"
                stroke="#16a34a"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Orders Chart */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Order Count (30 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Tooltip
                labelFormatter={(date) => new Date(date).toLocaleDateString()}
              />
              <Bar dataKey="totalOrders" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top Items */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Top Selling Items</h2>
        <div className="space-y-3">
          {topItems?.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center pb-3 border-b last:border-b-0">
              <div className="flex items-center space-x-3">
                <Badge type="primary">{idx + 1}</Badge>
                <span className="font-medium">{item.name}</span>
              </div>
              <span className="text-lg font-bold text-green-600">{item.quantity} sold</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Revenue Summary */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Revenue Summary (30 Days)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(revenueStats?.totalRevenue || 0)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Average Daily Revenue</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatCurrency(revenueStats?.averageRevenue || 0)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Orders</p>
            <p className="text-2xl font-bold text-purple-600">
              {revenueStats?.totalOrders || 0}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
