'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Sendbird components to avoid SSR issues
const SendbirdProvider = dynamic(() => import('@sendbird/uikit-react/SendbirdProvider'), {
  ssr: false,
});

const SendbirdApp = dynamic(() => import('@sendbird/uikit-react/App'), {
  ssr: false,
});

export default function BasicPage() {
  const [isClient, setIsClient] = useState(false);
  const [appId, setAppId] = useState('');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    // Ensure we're on the client side
    setIsClient(true);
    setAppId(process.env.NEXT_PUBLIC_SENDBIRD_APP_ID || '');
    setUserId(process.env.NEXT_PUBLIC_SENDBIRD_USER_ID || '');

    // Mock MediaRecorder if not available (for SSR compatibility)
    if (typeof window !== 'undefined' && !window.MediaRecorder) {
      (window as any).MediaRecorder = class MockMediaRecorder {
        static isTypeSupported() { return false; }
        constructor() {}
        start() {}
        stop() {}
        addEventListener() {}
        removeEventListener() {}
      };
    }
  }, []);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-700">Loading...</div>
        </div>
      </div>
    );
  }

  console.log('Basic page rendering with:', { appId, userId });

  if (!appId || !userId) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Configuration Error</h1>
        <p>Missing environment variables:</p>
        <ul className="list-disc list-inside mt-2">
          {!appId && <li>NEXT_PUBLIC_SENDBIRD_APP_ID</li>}
          {!userId && <li>NEXT_PUBLIC_SENDBIRD_USER_ID</li>}
        </ul>
      </div>
    );
  }

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <SendbirdProvider
        appId={appId}
        userId={userId}
        nickname={`User_${userId.split('_').pop() || userId}`}
        theme="light"
        config={{
          logLevel: 'error',
        }}
      >
        <SendbirdApp
          appId={appId}
          userId={userId}
        />
      </SendbirdProvider>
    </div>
  );
}
