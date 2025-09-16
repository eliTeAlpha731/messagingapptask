'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Import standalone mock chat as primary option
const StandaloneMockChat = dynamic(() => import('@/components/StandaloneMockChat'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <div className="text-lg text-gray-700">Loading chat...</div>
      </div>
    </div>
  ),
});

// Sendbird-integrated chat component
const SendbirdChatApp = dynamic(() => import('@/components/SendbirdChatApp'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <div className="text-lg text-black font-bold">Loading Sendbird chat...</div>
      </div>
    </div>
  ),
});

export default function Home() {
  const [appId, setAppId] = useState('');
  const [userId, setUserId] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [useMockOnly, setUseMockOnly] = useState(true); // Start with mock by default

  // Load environment variables on component mount
  useEffect(() => {
    const envAppId = process.env.NEXT_PUBLIC_SENDBIRD_APP_ID;
    const envUserId = process.env.NEXT_PUBLIC_SENDBIRD_USER_ID;
    
    if (envAppId) {
      setAppId(envAppId);
    }
    if (envUserId) {
      setUserId(envUserId);
    }
    
    // Auto-configure if both environment variables are present
    if (envAppId && envUserId) {
      setIsConfigured(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (appId.trim() && userId.trim()) {
      setIsConfigured(true);
    }
  };

  const handleReset = () => {
    setIsConfigured(false);
  };

  if (isConfigured) {
    return (
      <div className="h-screen w-full relative">
        <div className="absolute top-4 right-4 z-10 flex space-x-2">
          <button
            onClick={() => setUseMockOnly(!useMockOnly)}
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              useMockOnly
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {useMockOnly ? '✅ Mock Mode' : '🔄 Try Sendbird'}
          </button>
          <button
            onClick={handleReset}
            className="bg-gray-500 text-white px-3 py-1 rounded-md hover:bg-gray-600 transition-colors text-sm"
          >
            Reset Config
          </button>
        </div>

        {useMockOnly ? (
          <StandaloneMockChat appId={appId} userId={userId} />
        ) : (
          <SendbirdChatApp appId={appId} userId={userId} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-black">💬 Messaging App</h1>

        {/* Quick Start Option */}
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-sm font-bold text-black mb-2">🚀 Quick Start (Recommended)</h3>
          <p className="text-sm text-black mb-3 font-bold">
            Try the fully functional mock chat interface - no configuration needed!
          </p>
          <button
            onClick={() => {
              setAppId('demo-app-id');
              setUserId('demo-user-id');
              setUseMockOnly(true);
              setIsConfigured(true);
            }}
            className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors font-bold"
          >
            Launch Mock Chat Demo
          </button>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-black font-bold">or configure Sendbird</span>
          </div>
        </div>

        <p className="text-black text-center mb-6 text-sm font-bold">
          Enter your Sendbird credentials to connect to real Sendbird services
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="appId" className="block text-sm font-bold text-black mb-2">
              Sendbird App ID *
            </label>
            <input
              type="text"
              id="appId"
              value={appId}
              onChange={(e) => setAppId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black font-bold"
              placeholder="Enter your Sendbird App ID"
              required
            />
          </div>

          <div>
            <label htmlFor="userId" className="block text-sm font-bold text-black mb-2">
              User ID *
            </label>
            <input
              type="text"
              id="userId"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black font-bold"
              placeholder="Enter your User ID"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors font-bold"
          >
            Connect to Sendbird
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h3 className="text-sm font-bold text-black mb-2">Environment Status:</h3>
          <div className="text-xs text-black space-y-1 font-bold">
            <div>Sendbird App ID: {process.env.NEXT_PUBLIC_SENDBIRD_APP_ID ? '✅ Found' : '❌ Not set'}</div>
            <div>Sendbird User ID: {process.env.NEXT_PUBLIC_SENDBIRD_USER_ID ? '✅ Found' : '❌ Not set'}</div>
            <div className="mt-2 pt-2 border-t border-blue-200">
              <span className="font-bold">💡 Tip:</span> Use the mock demo above if you don't have Sendbird credentials
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-md">
          <h3 className="text-sm font-bold text-black mb-2">Features Available:</h3>
          <div className="text-xs text-black space-y-1 font-bold">
            <div>✅ Mock Chat Interface (Always Available)</div>
            <div>✅ Real-time Message Simulation</div>
            <div>✅ Multiple Channels & Users</div>
            <div>✅ Responsive Design</div>
            <div>{process.env.NEXT_PUBLIC_SENDBIRD_APP_ID ? '✅' : '⚠️'} Sendbird Integration</div>
          </div>
        </div>
      </div>
    </div>
  );
}
