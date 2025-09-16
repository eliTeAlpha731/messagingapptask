'use client';

import React, { useEffect, useState } from 'react';
import SendbirdApp from '@sendbird/uikit-react/App';
import { useSendbirdStateContext } from '@sendbird/uikit-react';
import { useSendbirdEvents } from '@/hooks/useSendbirdEvents';

interface SendbirdChatAppProps {
  appId: string;
  userId: string;
}

const SendbirdChatApp: React.FC<SendbirdChatAppProps> = ({ appId, userId }) => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use the global Sendbird context
  const sendbirdContext = useSendbirdStateContext();
  
  // Initialize Sendbird events
  useSendbirdEvents({ userId });

  useEffect(() => {
    if (sendbirdContext?.stores?.sdkStore?.sdk) {
      console.log('✅ Sendbird SDK is ready');
      setIsReady(true);
      setError(null);
    } else {
      console.log('⏳ Waiting for Sendbird SDK...');
    }
  }, [sendbirdContext]);

  // Handle connection errors
  useEffect(() => {
    const checkConnection = () => {
      try {
        if (sendbirdContext?.stores?.sdkStore?.sdk) {
          const sdk = sendbirdContext.stores.sdkStore.sdk;
          const connectionState = sdk.connectionState || sdk.getConnectionState?.();
          
          if (connectionState === 'OPEN') {
            setIsReady(true);
            setError(null);
          } else if (connectionState === 'CLOSED') {
            setError('Connection closed. Attempting to reconnect...');
          }
        }
      } catch (err) {
        console.error('Error checking Sendbird connection:', err);
        setError('Failed to connect to Sendbird. Using mock data instead.');
      }
    };

    const interval = setInterval(checkConnection, 2000);
    checkConnection(); // Check immediately

    return () => clearInterval(interval);
  }, [sendbirdContext]);

  if (error) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <div className="text-center p-6 max-w-md">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-bold text-black mb-2">Connection Error</h3>
          <p className="text-black mb-4 font-bold">{error}</p>
          <div className="text-sm text-black font-bold">
            The app will continue to work with mock data.
          </div>
        </div>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-bold text-black mb-2">Connecting to Sendbird...</h3>
          <p className="text-black font-bold">Setting up your chat experience</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-white">
      <SendbirdApp
        appId={appId}
        userId={userId}
      />
    </div>
  );
};

export default SendbirdChatApp;
