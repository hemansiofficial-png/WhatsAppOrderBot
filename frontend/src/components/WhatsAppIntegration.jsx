import React, { useState } from 'react';
import QRCode from 'qrcode.react';
import { Card, Loading, Alert } from './Common';
import { useQRCode, useWhatsAppLink, useAuth } from '../hooks/useApi';
import { useAuth as useAuthContext } from '../context/AuthContext';
import { Copy, Download, Share2 } from 'lucide-react';

export const WhatsAppIntegration = () => {
  const { restaurant } = useAuthContext();
  const { data: qrData, isLoading: qrLoading } = useQRCode();
  const { data: linkData, isLoading: linkLoading } = useWhatsAppLink();
  const [copied, setCopied] = useState(false);

  if (qrLoading || linkLoading) return <Loading />;

  const whatsappLink = linkData?.link;
  const qrCodeUrl = qrData?.qrCode;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(whatsappLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    const element = document.getElementById('qrcode');
    const url = element.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `${restaurant?.name}-whatsapp-qr.png`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">WhatsApp Integration</h1>

      {!restaurant?.whatsappActive && (
        <Alert
          type="warning"
          title="WhatsApp Not Active"
          message="Complete your WhatsApp integration setup to enable mobile ordering."
        />
      )}

      {/* QR Code */}
      {qrCodeUrl && (
        <Card>
          <h2 className="text-2xl font-semibold mb-4">📱 WhatsApp QR Code</h2>
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-white p-4 rounded-lg border">
              <QRCode value={whatsappLink} size={300} id="qrcode" />
            </div>
            <p className="text-gray-600">Scan to start ordering via WhatsApp</p>
            <button
              onClick={handleDownloadQR}
              className="btn-primary flex items-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download QR Code</span>
            </button>
          </div>
        </Card>
      )}

      {/* WhatsApp Link */}
      {whatsappLink && (
        <Card>
          <h2 className="text-2xl font-semibold mb-4">🔗 WhatsApp Link</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-2 bg-gray-100 p-4 rounded-lg">
              <input
                type="text"
                value={whatsappLink}
                readOnly
                className="flex-1 bg-transparent text-gray-800 focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="p-2 hover:bg-gray-200 rounded transition"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
            {copied && (
              <Alert type="success" message="Link copied to clipboard!" />
            )}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center space-x-2 justify-center"
            >
              <Share2 className="w-5 h-5" />
              <span>Open WhatsApp</span>
            </a>
          </div>
        </Card>
      )}

      {/* Setup Instructions */}
      <Card>
        <h2 className="text-2xl font-semibold mb-4">📋 Setup Instructions</h2>
        <div className="space-y-4 text-gray-700">
          <div>
            <h3 className="font-semibold mb-2">Step 1: Share QR Code</h3>
            <p>
              Download and display the QR code in your restaurant or share it on social media.
              Customers can scan it to start ordering.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Step 2: Share Link</h3>
            <p>
              Use the WhatsApp link on your website, Instagram bio, or any marketing material
              to direct customers to WhatsApp.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Step 3: Manage Menu</h3>
            <p>
              Go to the Menu section to add your items, categories, and prices. The bot will
              automatically show them to customers.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Step 4: Monitor Orders</h3>
            <p>
              New orders will appear in the Orders section. Update order status to keep
              customers informed.
            </p>
          </div>
        </div>
      </Card>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <h3 className="font-semibold mb-2">✅ Automated Ordering</h3>
          <p className="text-sm text-gray-600">
            Customers browse your menu and place orders via WhatsApp.
          </p>
        </Card>
        <Card>
          <h3 className="font-semibold mb-2">📊 Real-time Updates</h3>
          <p className="text-sm text-gray-600">
            Customers receive instant order status updates.
          </p>
        </Card>
        <Card>
          <h3 className="font-semibold mb-2">💬 Direct Communication</h3>
          <p className="text-sm text-gray-600">
            Keep customers engaged through WhatsApp messaging.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default WhatsAppIntegration;
