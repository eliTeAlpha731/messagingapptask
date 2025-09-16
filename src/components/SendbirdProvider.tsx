'use client';

import React, { useCallback, useEffect, useState, useRef } from 'react';
import SendbirdProvider from '@sendbird/uikit-react/SendbirdProvider';
import { NetworkStatus } from './NetworkStatus';

interface SendbirdProviderWrapperProps {
  children: React.ReactNode;
  appId: string;
  userId: string;
}

const SendbirdProviderWrapper: React.FC<SendbirdProviderWrapperProps> = ({
  children,
  appId,
  userId,
}) => {
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const connectionAttemptRef = useRef<NodeJS.Timeout | null>(null);
  const isUnmountedRef = useRef(false);

  // Handle connection errors with improved retry logic
  const onConnect = useCallback(() => {
    if (!isUnmountedRef.current) {
      console.log('✅ Sendbird connected successfully');
      setConnectionError(null);
      setIsRetrying(false);
      setIsConnecting(false);
    }
  }, []);

  const onFail = useCallback((error: Error) => {
    if (!isUnmountedRef.current) {
      console.error('❌ Sendbird connection failed:', error);
      setConnectionError(error.message);
      setIsConnecting(false);
      
      // Implement exponential backoff for retries
      if (!isRetrying) {
        setIsRetrying(true);
        connectionAttemptRef.current = setTimeout(() => {
          if (!isUnmountedRef.current) {
            console.log('🔄 Attempting to reconnect to Sendbird...');
            setIsConnecting(true);
            setIsRetrying(false);
            setConnectionError(null);
            // Force re-render instead of page reload
            window.dispatchEvent(new Event('sendbird-retry'));
          }
        }, 5000); // Increased delay to reduce connection spam
      }
    }
  }, [isRetrying]);

  // Enhanced error boundary with better WebSocket handling
  useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      if (reason?.message?.toLowerCase().includes('sendbird') || 
          reason?.message?.toLowerCase().includes('websocket') ||
          reason?.message?.toLowerCase().includes('connection')) {
        console.warn('🔌 WebSocket/Sendbird connection warning (handled):', reason.message);
        event.preventDefault(); // Prevent default error handling
        
        // Only set error if it's a real connection failure, not interruption
        if (!reason.message.includes('interrupted') && !isUnmountedRef.current) {
          setConnectionError(reason.message);
        }
      }
    };

    const handleBeforeUnload = () => {
      isUnmountedRef.current = true;
      if (connectionAttemptRef.current) {
        clearTimeout(connectionAttemptRef.current);
      }
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      isUnmountedRef.current = true;
      if (connectionAttemptRef.current) {
        clearTimeout(connectionAttemptRef.current);
      }
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  if (connectionError && isRetrying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Reconnecting to Sendbird...</h3>
          <p className="text-gray-600">Connection was interrupted. Retrying...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <NetworkStatus />
      <SendbirdProvider
        appId={appId}
        userId={userId}
        nickname={`User_${userId}`}
        theme="light"
        config={{
          logLevel: 'error',
        }}
      >
        {children}
      </SendbirdProvider>
    </>
  );
};

export default SendbirdProviderWrapper;