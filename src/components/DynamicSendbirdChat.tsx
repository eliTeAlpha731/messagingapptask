'use client';

import dynamic from 'next/dynamic';
import React from 'react';

// Dynamically import SendbirdChat with no SSR to avoid window/document issues
const SendbirdChat = dynamic(() => import('./SendbirdChat'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen">
      <div className="text-lg">Loading chat...</div>
    </div>
  ),
});

interface DynamicSendbirdChatProps {
  appId: string;
  userId: string;
  onUserCreated?: (user: any) => void;
  onChannelCreated?: (channel: any) => void;
  onUserUpdated?: (user: any) => void;
}

const DynamicSendbirdChat: React.FC<DynamicSendbirdChatProps> = (props) => {
  return <SendbirdChat {...props} />;
};

export default DynamicSendbirdChat;