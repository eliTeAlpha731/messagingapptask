'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import SendbirdProvider from '@sendbird/uikit-react/SendbirdProvider';
import SendbirdApp from '@sendbird/uikit-react/App';
import '@sendbird/uikit-react/dist/index.css';

interface CleanSendbirdChatProps {
  appId: string;
  userId: string;
}

const CleanSendbirdChat: React.FC<CleanSendbirdChatProps> = ({
  appId,
  userId,
}) => {
  const [isReady, setIsReady] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');
  const [error, setError] = useState<string | null>(null);
  const initRef = useRef(false);
  const mountedRef = useRef(true);

  // Handle connection status updates
  const handleConnectionUpdate = useCallback((status: 'connecting' | 'connected' | 'error', errorMsg?: string) => {
    if (!mountedRef.current) return;
    
    setConnectionStatus(status);
    if (errorMsg) {
      setError(errorMsg);
    } else {
      setError(null);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    
    // Prevent double initialization in React StrictMode
    if (initRef.current) return;
    initRef.current = true;

    console.log('🚀 CleanSendbirdChat initializing with:', { appId, userId });
    
    // Add a small delay to ensure proper initialization
    const timer = setTimeout(() => {
      if (mountedRef.current) {
        setIsReady(true);
        handleConnectionUpdate('connected');
      }
    }, 1500);

    return () => {
      clearTimeout(timer);
      mountedRef.current = false;
      initRef.current = false;
    };
  }, [appId, userId, handleConnectionUpdate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  if (!isReady) {
    return (
      <div className="h-screen w-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-700">Initializing Chat...</div>
          <div className="text-sm text-gray-500 mt-2">Connecting to Sendbird</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-full bg-red-50 flex items-center justify-center">
        <div className="text-center p-6">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <div className="text-lg text-red-800 mb-2">Connection Error</div>
          <div className="text-sm text-red-600">{error}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-white">
      {/* Status Indicator */}
      <div className="absolute top-4 right-4 z-50">
        <div className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm border ${
          connectionStatus === 'connected' 
            ? 'bg-green-100 text-green-800 border-green-200' 
            : connectionStatus === 'connecting'
            ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
            : 'bg-red-100 text-red-800 border-red-200'
        }`}>
          {connectionStatus === 'connected' && '✅ Chat Ready'}
          {connectionStatus === 'connecting' && '🔄 Connecting...'}
          {connectionStatus === 'error' && '❌ Connection Error'}
        </div>
      </div>

      {/* Sendbird Chat Interface */}
      <div className="sendbird-app h-full w-full">
        <SendbirdApp
          appId={appId}
          userId={userId}
        />
      </div>
    </div>
  );
};

export default CleanSendbirdChat;
