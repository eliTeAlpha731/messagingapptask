'use client';

import { useEffect } from 'react';
import { useSendbirdStateContext } from '@sendbird/uikit-react';

interface UseSendbirdEventsProps {
  userId: string;
}

export const useSendbirdEvents = ({ userId }: UseSendbirdEventsProps) => {
  const { stores } = useSendbirdStateContext();
  const { sdkStore } = stores;
  const sdk = sdkStore.sdk;

  useEffect(() => {
    if (!sdk) return;

    // Create user in database when SDK is ready
    const createUserInDB = async () => {
      try {
        const currentUser = sdk.currentUser;
        if (currentUser) {
          const response = await fetch('/api/users', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              user_id: currentUser.userId,
              nickname: currentUser.nickname || `User_${currentUser.userId}`,
              profile_url: currentUser.profileUrl || null,
            }),
          });

          if (response.ok) {
            console.log('✅ User created/verified in database');
          } else {
            console.warn('⚠️ Failed to create user in database, but chat will still work');
          }
        }
      } catch (error) {
        console.warn('⚠️ Database not available for user creation:', error.message || error);
      }
    };

    // Group Channel event handler (Sendbird Chat SDK v4 style)
    const groupChannelHandler = {
      onChannelChanged: (channel: any) => {
        console.log('Channel changed:', channel);
      },
      onUserJoined: async (channel: any, user: any) => {
        console.log('User joined channel:', channel.url, user.userId);
        
        // Save channel creation event to database
        try {
          // For 1-1 channels, determine the chatmate
          let chatmateId = null;
          if (channel.memberCount === 2) {
            const members = channel.members;
            chatmateId = members.find((member: any) => member.userId !== userId)?.userId || null;
          }

          const response = await fetch('/api/channels', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              channel_url: channel.url,
              created_by: userId,
              chatmate_id: chatmateId,
            }),
          });

          if (response.ok) {
            console.log('✅ Channel saved to database');
          } else {
            console.warn('⚠️ Failed to save channel to database, but chat will still work');
          }
        } catch (error) {
          console.warn('⚠️ Database not available for channel creation:', error.message || error);
        }
      },
    };

    // Connection handler
    const connectionHandler = {
      onConnected: () => {
        console.log('Connected to Sendbird');
        createUserInDB();
      },
      onDisconnected: () => {
        console.log('Disconnected from Sendbird');
      },
      onReconnectStarted: () => {
        console.log('Reconnection started');
      },
      onReconnectSucceeded: () => {
        console.log('Reconnection succeeded');
      },
      onReconnectFailed: () => {
        console.log('Reconnection failed');
      },
    };

    // Add handlers using the correct API
    try {
      if (sdk.groupChannel && typeof sdk.groupChannel.addGroupChannelHandler === 'function') {
        sdk.groupChannel.addGroupChannelHandler('GROUP_CHANNEL_HANDLER', groupChannelHandler);
      }
      
      // Try different methods to add connection handler based on SDK version
      if (typeof sdk.addConnectionHandler === 'function') {
        sdk.addConnectionHandler('CONNECTION_HANDLER', connectionHandler);
      } else if (sdk.connectionManager && typeof sdk.connectionManager.addConnectionHandler === 'function') {
        sdk.connectionManager.addConnectionHandler('CONNECTION_HANDLER', connectionHandler);
      } else if (typeof sdk.addHandler === 'function') {
        sdk.addHandler('CONNECTION_HANDLER', connectionHandler);
      } else {
        console.warn('Connection handler API not found, trying alternative approach');
        // Alternative: Just create user if already connected
        if (sdk.connectionState === 'OPEN' || sdk.getConnectionState?.() === 'OPEN') {
          createUserInDB();
        }
      }
    } catch (error) {
      console.error('Error adding event handlers:', error);
    }

    // If already connected, create user
    try {
      if (sdk.connectionState === 'OPEN' || sdk.getConnectionState?.() === 'OPEN') {
        createUserInDB();
      }
    } catch (error) {
      console.error('Error checking connection state:', error);
    }

    // Cleanup function
    return () => {
      try {
        if (sdk.groupChannel && typeof sdk.groupChannel.removeGroupChannelHandler === 'function') {
          sdk.groupChannel.removeGroupChannelHandler('GROUP_CHANNEL_HANDLER');
        }
        
        if (typeof sdk.removeConnectionHandler === 'function') {
          sdk.removeConnectionHandler('CONNECTION_HANDLER');
        } else if (sdk.connectionManager && typeof sdk.connectionManager.removeConnectionHandler === 'function') {
          sdk.connectionManager.removeConnectionHandler('CONNECTION_HANDLER');
        } else if (typeof sdk.removeHandler === 'function') {
          sdk.removeHandler('CONNECTION_HANDLER');
        }
      } catch (error) {
        console.error('Error removing event handlers:', error);
      }
    };
  }, [sdk, userId]);
};
