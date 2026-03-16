import React, { useState } from 'react';
import { Card, Table, Badge, Modal, Select, Loading } from './Common';
import { useOrders, useUpdateOrderStatus } from '../hooks/useApi';
import { formatCurrency, formatDate, getStatusColor } from '../utils/helpers';
import { ChevronDown } from 'lucide-react';

export const OrderManager = () => {
  const [status, setStatus] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const { data: orders, isLoading } = useOrders(status ? { status } : {});
  const updateStatus = useUpdateOrderStatus();

  if (isLoading) return <Loading />;

  const handleStatusChange = async () => {
    if (!newStatus) return;
    await updateStatus.mutateAsync({
      id: selectedOrder.id,
      status: newStatus,
    });
    setShowModal(false);
    setSelectedOrder(null);
  };

  const statuses = [
    { value: 'PENDING', label: '⏳ Pending' },
    { value: 'CONFIRMED', label: '✅ Confirmed' },
    { value: 'PREPARING', label: '👨‍🍳 Preparing' },
    { value: 'READY', label: '🎉 Ready' },
    { value: 'DELIVERED', label: '🚚 Delivered' },
    { value: 'CANCELLED', label: '❌ Cancelled' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Order Management</h1>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input-field max-w-xs"
        >
          <option value="">All Orders</option>
          {statuses.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <Card>
        {orders && orders.length > 0 ? (
          <Table
            columns={[
              { key: 'id', label: 'Order ID', render: (val) => '#' + val.slice(0, 8) },
              {
                key: 'customer',
                label: 'Customer',
                render: (_, row) => row.customer?.name || row.customerPhone,
              },
              {
                key: 'totalPrice',
                label: 'Total',
                render: (val) => formatCurrency(val),
              },
              {
                key: 'status',
                label: 'Status',
                render: (val) => <Badge type="primary">{val}</Badge>,
              },
              {
                key: 'createdAt',
                label: 'Date',
                render: (val) => formatDate(val),
              },
            ]}
            data={orders}
            onRowClick={(order) => {
              setSelectedOrder(order);
              setNewStatus(order.status);
              setShowModal(true);
            }}
          />
        ) : (
          <p className="text-center text-gray-500 py-8">No orders found</p>
        )}
      </Card>

      {/* Order Details Modal */}
      <Modal
        isOpen={showModal}
        title={`Order ${selectedOrder?.id?.slice(0, 8)}`}
        onClose={() => setShowModal(false)}
        onConfirm={handleStatusChange}
        confirmText="Update Status"
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Customer</p>
              <p className="font-semibold">
                {selectedOrder.customer?.name || selectedOrder.customerPhone}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Items</p>
              <ul className="space-y-2 mt-2">
                {selectedOrder.orderItems?.map((item) => (
                  <li key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.menuItem?.name} x{item.quantity}
                    </span>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold">
                {formatCurrency(selectedOrder.totalPrice)}
              </p>
            </div>

            <Select
              label="Update Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              options={statuses}
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderManager;
