'use client';

import React, { useState, useEffect } from 'react';
import { mockUsers, mockChannels } from '../utils/mockData';

interface StandaloneMockChatProps {
  appId: string;
  userId: string;
}

const StandaloneMockChat: React.FC<StandaloneMockChatProps> = ({ appId, userId }) => {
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
        "That's interesting! 🤔",
        "I agree with you! 👍",
        "Thanks for sharing! 😊",
        "Good point! 💡",
        "Let me think about that... 🤯",
        "Absolutely! ✨",
        "I see what you mean. 👀",
        "Great idea! 🚀",
        "Hmm, tell me more! 🧐",
        "That makes sense! 💯",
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
    }, 1500 + Math.random() * 2000); // Random delay between 1.5-3.5 seconds
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="h-screen w-full bg-gray-100 flex">
      {/* Sidebar - Channel List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col custom-scrollbar">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-black">💬 Mock Chat</h2>
          <div className="text-sm text-black mt-1 font-bold">
            <span className="inline-flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              {currentUser.nickname}
            </span>
          </div>
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-black">
            <strong className="text-black">Demo Mode:</strong> This is a fully functional mock chat interface.
            Real Sendbird connection failed, but you can still experience the chat features!
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            <h3 className="text-sm font-bold text-black px-2 py-1 mb-2">Channels</h3>
            {mockChannels.map(channel => (
              <div
                key={channel.url}
                onClick={() => setSelectedChannel(channel.url)}
                className={`channel-item p-3 m-1 rounded-lg cursor-pointer touch-target ${
                  selectedChannel === channel.url ? 'selected' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-black flex items-center">
                    <span className="mr-2 text-black">#</span>
                    {channel.name}
                  </div>
                  {channel.unreadCount > 0 && (
                    <span className="unread-badge">
                      {channel.unreadCount}
                    </span>
                  )}
                </div>
                <div className="text-sm text-black truncate mt-1 font-bold">{channel.lastMessage}</div>
                <div className="text-xs text-black mt-1 flex items-center justify-between font-bold">
                  <span>{formatDate(channel.lastMessageTime)}</span>
                  <span>{formatTime(channel.lastMessageTime)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="text-xs text-black text-center font-bold">
            <div className="mb-1">App ID: <code className="bg-gray-300 px-2 py-1 rounded text-xs font-mono text-black">{appId.slice(0, 8)}...</code></div>
            <div>User ID: <code className="bg-gray-300 px-2 py-1 rounded text-xs font-mono text-black">{userId.slice(0, 12)}...</code></div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChannel ? (
          <>
            {/* Chat Header */}
            <div className="p-4 bg-white border-b border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-black flex items-center">
                    <span className="mr-2 text-black">#</span>
                    {mockChannels.find(c => c.url === selectedChannel)?.name}
                  </h3>
                  <div className="text-sm text-black flex items-center font-bold">
                    <div className="w-2 h-2 status-online rounded-full mr-2"></div>
                    {mockChannels.find(c => c.url === selectedChannel)?.members.length} members online
                  </div>
                </div>
                <div className="flex -space-x-2">
                  {mockChannels.find(c => c.url === selectedChannel)?.members.slice(0, 4).map((member, index) => (
                    <img
                      key={member.userId}
                      src={member.profileUrl}
                      alt={member.nickname}
                      className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                      title={member.nickname}
                      style={{ zIndex: 10 - index }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">👋</div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Welcome to #{mockChannels.find(c => c.url === selectedChannel)?.name}
                  </h3>
                  <p className="text-black font-bold">This is the beginning of your conversation. Say hello!</p>
                </div>
              ) : (
                messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender.userId === currentUser.userId ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md ${
                      message.sender.userId === currentUser.userId ? 'order-2' : 'order-1'
                    }`}>
                      {message.sender.userId !== currentUser.userId && (
                        <div className="flex items-center mb-1">
                          <img
                            src={message.sender.profileUrl}
                            alt={message.sender.nickname}
                            className="w-6 h-6 rounded-full mr-2"
                          />
                          <span className="text-xs font-bold text-black">
                            {message.sender.nickname}
                          </span>
                        </div>
                      )}
                      <div className={`message-bubble px-4 py-2 rounded-lg ${
                        message.sender.userId === currentUser.userId
                          ? 'own rounded-br-sm'
                          : 'other rounded-bl-sm'
                      }`}>
                        <div className={`text-sm font-bold ${
                          message.sender.userId === currentUser.userId ? 'text-white' : 'text-black'
                        }`}>{message.message}</div>
                        <div className={`text-xs mt-1 font-bold ${
                          message.sender.userId === currentUser.userId ? 'text-blue-100' : 'text-black'
                        }`}>
                          {formatTime(message.timestamp)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <form onSubmit={handleSendMessage} className="flex space-x-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder={`Message #${mockChannels.find(c => c.url === selectedChannel)?.name}`}
                    className="message-input w-full px-4 py-3 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="btn-primary px-6 py-3 rounded-lg touch-target"
                >
                  Send
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="text-6xl text-gray-400 mb-4">💬</div>
              <h3 className="text-xl font-bold text-black mb-2">Welcome to Mock Chat</h3>
              <p className="text-black mb-4 font-bold">Select a channel from the sidebar to start chatting</p>
              <div className="text-sm text-black font-bold">
                This is a fully functional mock chat interface that simulates real-time messaging
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StandaloneMockChat;
