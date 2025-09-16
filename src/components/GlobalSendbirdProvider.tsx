'use client';

import React, { useEffect, useState } from 'react';
import SendbirdProvider from '@sendbird/uikit-react/SendbirdProvider';

interface GlobalSendbirdProviderProps {
  children: React.ReactNode;
}

const GlobalSendbirdProvider: React.FC<GlobalSendbirdProviderProps> = ({ children }) => {
  const [appId, setAppId] = useState<string>('');
  const [userId, setUserId] = useState<string>('');
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    // Get environment variables
    const envAppId = process.env.NEXT_PUBLIC_SENDBIRD_APP_ID;
    const envUserId = process.env.NEXT_PUBLIC_SENDBIRD_USER_ID;
    
    if (envAppId && envUserId) {
      setAppId(envAppId);
      setUserId(envUserId);
      setIsConfigured(true);
      console.log('✅ Global Sendbird Provider configured with environment variables');
    } else {
      // Use default values for mock mode
      setAppId('demo-app-id');
      setUserId('demo-user-id');
      setIsConfigured(true);
      console.log('⚠️ Using demo credentials for Sendbird Provider');
    }
  }, []);

  // Don't render provider until configured
  if (!isConfigured) {
    return <>{children}</>;
  }

  return (
    <SendbirdProvider
      appId={appId}
      userId={userId}
      nickname={`User_${userId.split('_').pop() || userId}`}
      theme="light"
      config={{
        logLevel: 'error',
        isReactionEnabled: true,
        isMentionEnabled: true,
        isVoiceMessageEnabled: false,
        isTypingIndicatorEnabledOnChannelList: true,
        isMessageReceiptStatusEnabledOnChannelList: true,
      }}
      onUserIdReceived={(user) => {
        console.log('✅ Global Sendbird user connected:', user?.userId);
      }}
      colorSet={{
        '--sendbird-light-primary-500': '#4F46E5',
        '--sendbird-light-primary-400': '#6366F1',
        '--sendbird-light-primary-300': '#818CF8',
      }}
    >
      {children}
    </SendbirdProvider>
  );
};

export default GlobalSendbirdProvider;
