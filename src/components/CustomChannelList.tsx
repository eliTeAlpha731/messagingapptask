'use client';

import React, { useState } from 'react';
import ChannelList from '@sendbird/uikit-react/ChannelList';
import ProfileEditModal from './ProfileEditModal';

interface CustomChannelListProps {
  userId: string;
  onChannelSelect?: (channel: any) => void;
}

const CustomChannelList: React.FC<CustomChannelListProps> = ({
  userId,
  onChannelSelect,
}) => {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const customHeader = () => (
    <div className="flex items-center justify-between p-4 border-b">
      <h2 className="text-lg font-semibold">Channels</h2>
      <button
        onClick={() => setIsProfileModalOpen(true)}
        className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Edit Profile
      </button>
    </div>
  );

  return (
    <div className="h-full">
      <ChannelList
        onChannelSelect={onChannelSelect}
        renderHeader={customHeader}
      />
      
      {isProfileModalOpen && (
        <ProfileEditModal
          userId={userId}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}
    </div>
  );
};

export default CustomChannelList;
