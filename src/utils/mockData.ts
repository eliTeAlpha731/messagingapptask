export const mockUsers = [
  {
    userId: 'mock_user_1',
    nickname: 'John Doe',
    profileUrl: 'https://via.placeholder.com/100/4A90E2/FFFFFF?text=JD',
  },
  {
    userId: 'mock_user_2',
    nickname: 'Jane Smith',
    profileUrl: 'https://via.placeholder.com/100/E94B3C/FFFFFF?text=JS',
  },
  {
    userId: 'mock_user_3',
    nickname: 'Mike Johnson',
    profileUrl: 'https://via.placeholder.com/100/50C878/FFFFFF?text=MJ',
  },
  {
    userId: 'mock_user_4',
    nickname: 'Sarah Wilson',
    profileUrl: 'https://via.placeholder.com/100/9B59B6/FFFFFF?text=SW',
  },
];

export const mockMessages = [
  {
    id: 'msg_1',
    message: 'Hey everyone! Welcome to the chat!',
    sender: mockUsers[0],
    timestamp: Date.now() - 3600000, // 1 hour ago
    type: 'text',
  },
  {
    id: 'msg_2',
    message: 'Thanks for setting this up! Looking forward to chatting.',
    sender: mockUsers[1],
    timestamp: Date.now() - 3000000, // 50 minutes ago
    type: 'text',
  },
  {
    id: 'msg_3',
    message: 'This mock chat looks great! 🎉',
    sender: mockUsers[2],
    timestamp: Date.now() - 1800000, // 30 minutes ago
    type: 'text',
  },
  {
    id: 'msg_4',
    message: 'How can I help you today?',
    sender: mockUsers[3],
    timestamp: Date.now() - 600000, // 10 minutes ago
    type: 'text',
  },
];

export const mockChannels = [
  {
    url: 'mock_channel_1',
    name: 'General Chat',
    lastMessage: 'This mock chat looks great! 🎉',
    lastMessageTime: Date.now() - 1800000,
    members: mockUsers,
    unreadCount: 2,
    messages: mockMessages,
  },
  {
    url: 'mock_channel_2',
    name: 'Support',
    lastMessage: 'How can I help you today?',
    lastMessageTime: Date.now() - 600000,
    members: [mockUsers[0], mockUsers[3]],
    unreadCount: 1,
    messages: [mockMessages[3]],
  },
  {
    url: 'mock_channel_3',
    name: 'Random',
    lastMessage: 'Anyone up for a quick chat?',
    lastMessageTime: Date.now() - 7200000,
    members: [mockUsers[0], mockUsers[1], mockUsers[2]],
    unreadCount: 0,
    messages: [],
  },
];

export const mockSendbird = {
  connect: async (userId: string) => {
    return {
      userId,
      nickname: mockUsers.find(u => u.userId === userId)?.nickname || `User_${userId}`,
    };
  },
  disconnect: async () => true,
  getChannels: async () => mockChannels,
  createChannel: async (params: any) => ({
    url: `mock_channel_${Date.now()}`,
    name: params.name || 'New Channel',
    members: [],
    messages: [],
    unreadCount: 0,
  }),
  sendMessage: async (channelUrl: string, message: string) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      message,
      sender: mockUsers[0], // Current user
      timestamp: Date.now(),
      type: 'text',
    };

    // Find channel and add message
    const channel = mockChannels.find(c => c.url === channelUrl);
    if (channel) {
      channel.messages.push(newMessage);
      channel.lastMessage = message;
      channel.lastMessageTime = Date.now();
    }

    return newMessage;
  },
};