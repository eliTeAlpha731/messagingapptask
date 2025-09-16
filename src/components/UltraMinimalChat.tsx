'use client';

import React, { useEffect, useState } from 'react';
import SendbirdApp from '@sendbird/uikit-react/App';
import '@sendbird/uikit-react/dist/index.css';
import { mockUsers, mockChannels } from '../utils/mockData';

interface UltraMinimalChatProps {
  appId: string;
  userId: string;
}

const UltraMinimalChat: React.FC<UltraMinimalChatProps> = ({ appId, userId }) => {
  const [isClient, setIsClient] = useState(false);
  const [useMock, setUseMock] = useState(true); // Start with mock by default
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionAttempted, setConnectionAttempted] = useState(false);

  useEffect(() => {
    setIsClient(true);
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

  // Try connecting to Sendbird, fallback to mock on error
  useEffect(() => {
    if (!isClient || connectionAttempted) return;

    let isMounted = true;
    setIsConnecting(true);
    setConnectionAttempted(true);

    const tryConnect = async () => {
      try {
        // Try to connect to Sendbird with proper API
        const SendbirdChat = (await import('@sendbird/chat')).default;
        const { GroupChannelModule } = await import('@sendbird/chat/groupChannel');

        const chat = SendbirdChat.init({
          appId,
          modules: [new GroupChannelModule()],
        });

        await chat.connect(userId);

        if (isMounted) {
          setUseMock(false);
          setError(null);
          console.log('✅ Successfully connected to Sendbird');
        }
      } catch (e: any) {
        console.error('Sendbird connection error:', e);
        if (isMounted) {
          setError('Sendbird connection failed. Using mock data for demonstration.');
          setUseMock(true);
        }
      } finally {
        if (isMounted) {
          setIsConnecting(false);
        }
      }
    };

    // Add a small delay to show loading state
    setTimeout(tryConnect, 1000);
    return () => { isMounted = false; };
  }, [isClient, appId, userId, connectionAttempted]);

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

  console.log('🚀 UltraMinimalChat rendering with:', { appId, userId, useMock });

  if (useMock) {
    return <MockChatInterface error={error} onRetry={() => {
      setUseMock(false);
      setError(null);
      setConnectionAttempted(false);
    }} />;
  }

  return (
    <div style={{ height: '100vh', width: '100%', backgroundColor: 'white' }}>
      <SendbirdApp
        appId={appId}
        userId={userId}
      />
    </div>
  );
};

// Mock Chat Interface Component
interface MockChatInterfaceProps {
  error: string | null;
  onRetry: () => void;
}

const MockChatInterface: React.FC<MockChatInterfaceProps> = ({ error, onRetry }) => {
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [currentUser] = useState(mockUsers[0]);

  useEffect(() => {
    if (selectedChannel) {
      const channel = mockChannels.find(c => c.url === selectedChannel);
      setMessages(channel?.messages || []);
    }
  }, [selectedChannel]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChannel) return;

    const message = {
      id: `msg_${Date.now()}`,
      message: newMessage,
      sender: currentUser,
      timestamp: Date.now(),
      type: 'text',
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate a response after 2 seconds
    setTimeout(() => {
      const responses = [
        "That's interesting!",
        "I agree with you.",
        "Thanks for sharing!",
        "Good point!",
        "Let me think about that...",
        "Absolutely!",
        "I see what you mean.",
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const responseMessage = {
        id: `msg_${Date.now()}_response`,
        message: randomResponse,
        sender: mockUsers[Math.floor(Math.random() * (mockUsers.length - 1)) + 1],
        timestamp: Date.now(),
        type: 'text',
      };

      setMessages(prev => [...prev, responseMessage]);
    }, 2000);
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-screen w-full bg-gray-100 flex">
      {/* Sidebar - Channel List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col custom-scrollbar">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-black">💬 Mock Chat</h2>
          <div className="text-sm text-black mt-1 font-bold">
            Logged in as: <span className="font-bold text-black">{currentUser.nickname}</span>
          </div>
          {error && (
            <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="text-black text-sm font-bold">{error}</div>
              <button
                onClick={onRetry}
                className="mt-2 px-3 py-1 bg-yellow-100 text-black rounded text-sm hover:bg-yellow-200 transition-colors font-bold"
              >
                Try Real Sendbird
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            <h3 className="text-sm font-bold text-black px-2 py-1">Channels</h3>
            {mockChannels.map(channel => (
              <div
                key={channel.url}
                onClick={() => setSelectedChannel(channel.url)}
                className={`channel-item p-3 m-1 rounded-lg cursor-pointer touch-target ${
                  selectedChannel === channel.url ? 'selected' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-black">{channel.name}</div>
                  {channel.unreadCount > 0 && (
                    <span className="unread-badge">
                      {channel.unreadCount}
                    </span>
                  )}
                </div>
                <div className="text-sm text-black truncate mt-1 font-bold">{channel.lastMessage}</div>
                <div className="text-xs text-black mt-1 font-bold">
                  {formatTime(channel.lastMessageTime)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChannel ? (
          <>
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-black">
                    #{mockChannels.find(c => c.url === selectedChannel)?.name}
                  </h3>
                  <div className="text-sm text-black font-bold">
                    {mockChannels.find(c => c.url === selectedChannel)?.members.length} members
                  </div>
                </div>
                <div className="flex space-x-2">
                  {mockChannels.find(c => c.url === selectedChannel)?.members.slice(0, 3).map(member => (
                    <img
                      key={member.userId}
                      src={member.profileUrl}
                      alt={member.nickname}
                      className="w-8 h-8 rounded-full"
                      title={member.nickname}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.sender.userId === currentUser.userId ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender.userId === currentUser.userId
                      ? 'bg-blue-500 text-white'
                      : 'bg-white border border-gray-200'
                  }`}>
                    {message.sender.userId !== currentUser.userId && (
                      <div className="text-xs font-semibold text-gray-600 mb-1">
                        {message.sender.nickname}
                      </div>
                    )}
                    <div className="text-sm">{message.message}</div>
                    <div className={`text-xs mt-1 ${
                      message.sender.userId === currentUser.userId ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Send
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="text-6xl text-gray-300 mb-4">💬</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Welcome to Mock Chat</h3>
              <p className="text-gray-600">Select a channel from the sidebar to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UltraMinimalChat;
