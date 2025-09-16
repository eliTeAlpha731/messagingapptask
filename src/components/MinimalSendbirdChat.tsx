'use client';

import React, { useEffect, useState } from 'react';
import SendbirdProvider from '@sendbird/uikit-react/SendbirdProvider';
import SendbirdApp from '@sendbird/uikit-react/App';
import '@sendbird/uikit-react/dist/index.css';

interface MinimalSendbirdChatProps {
  appId: string;
  userId: string;
}

const MinimalSendbirdChat: React.FC<MinimalSendbirdChatProps> = ({
  appId,
  userId,
}) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');

  useEffect(() => {
    // Skip database initialization for now to focus on UI
    // Database can be enabled later when PostgreSQL is properly configured
    console.log('⚠️ Database initialization skipped - running in Chat Only mode');
    setDbStatus('disconnected');
    setIsInitialized(true);

    // Uncomment below to enable database initialization:
    /*
    const initDB = async () => {
      try {
        const response = await fetch('/api/init-db', {
          method: 'POST',
        });
        if (response.ok) {
          console.log('✅ Database initialized successfully');
          setDbStatus('connected');
        } else {
          const errorText = await response.text();
          console.warn('⚠️ Database initialization failed:', errorText);
          console.warn('⚠️ Chat will work without database persistence');
          setDbStatus('disconnected');
        }
      } catch (error) {
        console.warn('⚠️ Database initialization error:', error);
        console.warn('⚠️ Chat will work without database persistence');
        setDbStatus('disconnected');
      } finally {
        setIsInitialized(true);
      }
    };
    setTimeout(initDB, 1000);
    */
  }, []);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-700">Initializing chat...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full relative bg-white">
      {/* Database Status Indicator */}
      <div className="absolute top-4 right-4 z-50">
        <div className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${
          dbStatus === 'connected'
            ? 'bg-green-100 text-green-800 border border-green-200'
            : dbStatus === 'disconnected'
            ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
            : 'bg-gray-100 text-gray-800 border border-gray-200'
        }`}>
          {dbStatus === 'connected' && '✅ Database Connected'}
          {dbStatus === 'disconnected' && '⚠️ Database Offline (Chat Only)'}
          {dbStatus === 'checking' && '🔄 Checking Database...'}
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="h-full w-full">
        <SendbirdProvider
          appId={appId}
          userId={userId}
          nickname={`User_${userId}`}
          theme="light"
          config={{
            logLevel: 'warn',
          }}
        >
          <div className="sendbird-app h-full w-full">
            <SendbirdApp
              appId={appId}
              userId={userId}
            />
          </div>
        </SendbirdProvider>
      </div>
    </div>
  );
};

export default MinimalSendbirdChat;