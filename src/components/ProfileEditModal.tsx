'use client';

import React, { useState, useEffect } from 'react';
import { useSendbirdStateContext } from '@sendbird/uikit-react';
import { validateUserInfo } from '@/utils/validation';

interface ProfileEditModalProps {
  userId: string;
  onClose: () => void;
}

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  userId,
  onClose,
}) => {
  const [nickname, setNickname] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { stores } = useSendbirdStateContext();
  const { sdkStore } = stores;
  const sdk = sdkStore.sdk;

  useEffect(() => {
    // Load current user info
    if (sdk && sdk.currentUser) {
      setNickname(sdk.currentUser.nickname || '');
      setProfileUrl(sdk.currentUser.profileUrl || '');
    }
  }, [sdk]);

  const validateInputs = () => {
    const validation = validateUserInfo(nickname, profileUrl);
    if (!validation.isValid) {
      setError(validation.error || 'Invalid input');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validateInputs()) {
      return;
    }

    setIsLoading(true);

    try {
      if (!sdk) {
        throw new Error('Sendbird SDK not initialized');
      }

      // Update user info in Sendbird
      const updatedUser = await sdk.updateCurrentUserInfo({
        nickname: nickname.trim(),
        profileUrl: profileUrl.trim() || null,
      });

      // Update user info in backend database
      const response = await fetch(`/api/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nickname: nickname.trim(),
          profile_url: profileUrl.trim() || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update user in database');
      }

      console.log('User updated successfully:', updatedUser);
      onClose();
    } catch (error) {
      console.error('Error updating user:', error);
      setError(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Edit Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={isLoading}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="nickname" className="block text-sm font-medium text-gray-700 mb-2">
              Nickname *
            </label>
            <input
              type="text"
              id="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your nickname"
              maxLength={30}
              required
              disabled={isLoading}
            />
            <p className="text-xs text-gray-500 mt-1">
              {nickname.length}/30 characters
            </p>
          </div>

          <div className="mb-4">
            <label htmlFor="profileUrl" className="block text-sm font-medium text-gray-700 mb-2">
              Profile Image URL
            </label>
            <input
              type="url"
              id="profileUrl"
              value={profileUrl}
              onChange={(e) => setProfileUrl(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/image.jpg"
              disabled={isLoading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Optional: Enter a valid image URL
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileEditModal;
