'use client';

import React, { useEffect, useState } from 'react';
import SendbirdApp from '@sendbird/uikit-react/App';
import { useSendbirdEvents } from '@/hooks/useSendbirdEvents';
import SendbirdProviderWrapper from './SendbirdProvider';

interface SendbirdChatProps {
  appId: string;
  userId: string;
  onUserCreated?: (user: any) => void;
  onChannelCreated?: (channel: any) => void;
  onUserUpdated?: (user: any) => void;
}

const SendbirdChatWrapper: React.FC<{ userId: string }> = ({ userId }) => {
  useSendbirdEvents({ userId });
  return null;
};

const SendbirdChatContent: React.FC<{ appId: string; userId: string }> = ({ appId, userId }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Initialize database on component mount
    const initDB = async () => {
      try {
        const response = await fetch('/api/init-db', {
          method: 'POST',
        });
        if (response.ok) {
          console.log('Database initialized successfully');
        }
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };

    initDB();
    setIsInitialized(true);
  }, []);

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-lg text-red-600 mb-4">Error loading chat</div>
          <div className="text-sm text-gray-600">{error}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Initializing chat...</div>
      </div>
    );
  }

  try {
    return (
      <div className="h-screen w-full">
        <SendbirdApp
          appId={appId}
          userId={userId}
        />
        <SendbirdChatWrapper userId={userId} />
      </div>
    );
  } catch (err) {
    console.error('Error rendering SendbirdApp:', err);
    setError(err instanceof Error ? err.message : 'Unknown error occurred');
    return null;
  }
};

const SendbirdChat: React.FC<SendbirdChatProps> = ({
  appId,
  userId,
  onUserCreated,
  onChannelCreated,
  onUserUpdated,
}) => {
  return (
    <SendbirdProviderWrapper appId={appId} userId={userId}>
      <SendbirdChatContent appId={appId} userId={userId} />
    </SendbirdProviderWrapper>
  );
};

export default SendbirdChat;
