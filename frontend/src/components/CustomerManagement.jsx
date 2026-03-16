import React, { useState } from 'react';
import { Card, Table, Modal, Input, Loading, Badge } from './Common';
import { useCustomers, useTopCustomers } from '../hooks/useApi';
import { formatDate } from '../utils/helpers';
import { Users, Search } from 'lucide-react';

export const CustomerManagement = () => {
  const [searchPhone, setSearchPhone] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const { data: customers, isLoading } = useCustomers({ limit: 100 });
  const { data: topCustomers } = useTopCustomers(5);

  if (isLoading) return <Loading />;

  const filteredCustomers = customers?.filter(
    (c) => !searchPhone || c.phone.includes(searchPhone)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Customers</h1>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by phone..."
            value={searchPhone}
            onChange={(e) => setSearchPhone(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Top Customers */}
      {topCustomers && topCustomers.length > 0 && (
        <Card>
          <h2 className="text-xl font-semibold mb-4">🌟 Top Customers</h2>
          <div className="space-y-3">
            {topCustomers.map((customer, idx) => (
              <div key={customer.id} className="flex items-center justify-between pb-3 border-b last:border-b-0">
                <div className="flex items-center space-x-3">
                  <Badge type="primary">#{idx + 1}</Badge>
                  <div>
                    <p className="font-semibold">{customer.name || 'Unknown'}</p>
                    <p className="text-sm text-gray-600">{customer.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{customer.totalOrders}</p>
                  <p className="text-sm text-gray-600">orders</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* All Customers */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">All Customers ({customers?.length || 0})</h2>
        {filteredCustomers && filteredCustomers.length > 0 ? (
          <Table
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'phone', label: 'Phone' },
              {
                key: 'totalOrders',
                label: 'Total Orders',
              },
              {
                key: 'lastOrderAt',
                label: 'Last Order',
                render: (val) => (val ? formatDate(val) : 'Never'),
              },
            ]}
            data={filteredCustomers}
            onRowClick={(customer) => {
              setSelectedCustomer(customer);
              setShowModal(true);
            }}
          />
        ) : (
          <p className="text-center text-gray-500 py-8">No customers found</p>
        )}
      </Card>

      {/* Customer Details Modal */}
      <Modal
        isOpen={showModal}
        title={selectedCustomer?.name || 'Customer Details'}
        onClose={() => setShowModal(false)}
      >
        {selectedCustomer && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-semibold">{selectedCustomer.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold">{selectedCustomer.totalOrders}</p>
            </div>
            {selectedCustomer.lastOrderAt && (
              <div>
                <p className="text-sm text-gray-600">Last Order</p>
                <p className="font-semibold">{formatDate(selectedCustomer.lastOrderAt)}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CustomerManagement;
