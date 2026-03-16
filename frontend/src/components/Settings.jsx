import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useUpdateProfile } from '../hooks/useApi';
import { Card, Input, Alert, Loading } from './Common';
import { Settings, Lock } from 'lucide-react';

export const Settings = () => {
  const { restaurant, updateProfile } = useAuth();
  const updateMutation = useUpdateProfile();
  const [profileForm, setProfileForm] = useState({
    name: restaurant?.name || '',
    phone: restaurant?.phone || '',
    address: restaurant?.address || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await updateMutation.mutateAsync(profileForm);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      {/* Restaurant Info */}
      <Card>
        <h2 className="text-2xl font-semibold mb-4 flex items-center space-x-2">
          <Settings className="w-6 h-6" />
          <span>Restaurant Information</span>
        </h2>

        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <Input
            label="Restaurant Name"
            value={profileForm.name}
            onChange={(e) =>
              setProfileForm({ ...profileForm, name: e.target.value })
            }
          />
          <Input
            label="Phone Number"
            type="tel"
            value={profileForm.phone}
            onChange={(e) =>
              setProfileForm({ ...profileForm, phone: e.target.value })
            }
          />
          <Input
            label="Address"
            value={profileForm.address}
            onChange={(e) =>
              setProfileForm({ ...profileForm, address: e.target.value })
            }
          />

          <button type="submit" className="btn-primary" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
          </button>

          {message && (
            <Alert
              type={message.type}
              message={message.text}
              onClose={() => setMessage('')}
            />
          )}
        </form>
      </Card>

      {/* Plan Info */}
      <Card>
        <h2 className="text-2xl font-semibold mb-4">📊 Current Plan</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600">Plan Type</p>
            <p className="text-2xl font-bold text-green-600">{restaurant?.plan}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {['STARTER', 'PRO', 'ENTERPRISE'].map((plan) => (
              <div key={plan} className={`p-4 border rounded-lg ${
                restaurant?.plan === plan ? 'border-green-600 bg-green-50' : 'border-gray-200'
              }`}>
                <h3 className="font-semibold mb-2">{plan}</h3>
                <ul className="text-sm space-y-1 text-gray-600">
                  {plan === 'STARTER' && (
                    <>
                      <li>✓ Up to 50 menu items</li>
                      <li>✓ Basic analytics</li>
                      <li>✓ Email support</li>
                    </>
                  )}
                  {plan === 'PRO' && (
                    <>
                      <li>✓ Unlimited menu items</li>
                      <li>✓ Advanced analytics</li>
                      <li>✓ Priority support</li>
                      <li>✓ Customer management</li>
                    </>
                  )}
                  {plan === 'ENTERPRISE' && (
                    <>
                      <li>✓ Everything in Pro</li>
                      <li>✓ Multi-location</li>
                      <li>✓ Dedicated account manager</li>
                      <li>✓ Custom integrations</li>
                    </>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h2 className="text-2xl font-semibold mb-4 flex items-center space-x-2">
          <Lock className="w-6 h-6" />
          <span>Security</span>
        </h2>
        <p className="text-gray-600 mb-4">
          Password must be at least 8 characters with uppercase, lowercase, and number.
        </p>
        <form className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                currentPassword: e.target.value,
              })
            }
          />
          <Input
            label="New Password"
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                newPassword: e.target.value,
              })
            }
          />
          <Input
            label="Confirm Password"
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                confirmPassword: e.target.value,
              })
            }
          />
          <button type="button" className="btn-primary" disabled={true}>
            Change Password [Coming Soon]
          </button>
        </form>
      </Card>
    </div>
  );
};

export default Settings;
