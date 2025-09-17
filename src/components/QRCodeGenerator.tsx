import React, { useState } from 'react';
import { QrCode, Smartphone, Monitor, Download, RefreshCw } from 'lucide-react';

const QRCodeGenerator: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [connectedDevices, setConnectedDevices] = useState<string[]>(['iPhone 12', 'MacBook Pro']);

  // Simple QR code pattern (in a real app, this would be generated properly)
  const QRPattern = () => (
    <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
      <rect width="200" height="200" fill="white" />
      {/* Corner squares */}
      <rect x="10" y="10" width="50" height="50" fill="black" />
      <rect x="20" y="20" width="30" height="30" fill="white" />
      <rect x="25" y="25" width="20" height="20" fill="black" />
      
      <rect x="140" y="10" width="50" height="50" fill="black" />
      <rect x="150" y="20" width="30" height="30" fill="white" />
      <rect x="155" y="25" width="20" height="20" fill="black" />
      
      <rect x="10" y="140" width="50" height="50" fill="black" />
      <rect x="20" y="150" width="30" height="30" fill="white" />
      <rect x="25" y="155" width="20" height="20" fill="black" />
      
      {/* Random pattern to simulate QR code */}
      <rect x="70" y="10" width="10" height="10" fill="black" />
      <rect x="90" y="10" width="10" height="10" fill="black" />
      <rect x="110" y="10" width="10" height="10" fill="black" />
      <rect x="70" y="30" width="10" height="10" fill="black" />
      <rect x="110" y="30" width="10" height="10" fill="black" />
      <rect x="70" y="50" width="10" height="10" fill="black" />
      <rect x="90" y="50" width="10" height="10" fill="black" />
      <rect x="110" y="50" width="10" height="10" fill="black" />
      
      {/* More random patterns */}
      <rect x="10" y="70" width="10" height="10" fill="black" />
      <rect x="30" y="70" width="10" height="10" fill="black" />
      <rect x="50" y="70" width="10" height="10" fill="black" />
      <rect x="70" y="70" width="10" height="10" fill="black" />
      <rect x="90" y="70" width="10" height="10" fill="black" />
      <rect x="110" y="70" width="10" height="10" fill="black" />
      <rect x="130" y="70" width="10" height="10" fill="black" />
      <rect x="150" y="70" width="10" height="10" fill="black" />
      <rect x="170" y="70" width="10" height="10" fill="black" />
    </svg>
  );

  const handleDeviceConnect = () => {
    setIsScanning(true);
    setTimeout(() => {
      setConnectedDevices(prev => [...prev, 'iPad Air']);
      setIsScanning(false);
    }, 2000);
  };

  const handleRefreshCode = () => {
    // Simulate QR code refresh
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Link a Device</h3>
        <p className="text-gray-600">Scan this QR code with your phone to link WhatsApp Web</p>
      </div>

      <div className="flex flex-col items-center space-y-6">
        <div className="relative bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
          {isScanning ? (
            <div className="w-48 h-48 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
          ) : (
            <QRPattern />
          )}
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleRefreshCode}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          
          <button
            onClick={handleDeviceConnect}
            className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
          >
            <QrCode className="w-4 h-4" />
            <span>Scan QR Code</span>
          </button>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
        </div>

        <div className="w-full">
          <h4 className="font-medium text-gray-900 mb-3">Connected Devices</h4>
          <div className="space-y-2">
            {connectedDevices.map((device, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {device.includes('iPhone') || device.includes('iPad') ? (
                    <Smartphone className="w-5 h-5 text-gray-600" />
                  ) : (
                    <Monitor className="w-5 h-5 text-gray-600" />
                  )}
                  <span className="text-gray-900">{device}</span>
                </div>
                <button className="text-red-600 hover:text-red-700 text-sm">
                  Disconnect
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 max-w-md">
          <p>
            To use WhatsApp on your computer, scan this code with your phone. 
            Your phone needs to stay connected to the internet for this to work.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QRCodeGenerator;