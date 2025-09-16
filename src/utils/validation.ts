// Validation utilities for user inputs

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

// Nickname validation
export const validateNickname = (nickname: string): ValidationResult => {
  if (!nickname || !nickname.trim()) {
    return { isValid: false, error: 'Nickname is required' };
  }

  const trimmedNickname = nickname.trim();

  if (trimmedNickname.length < 1) {
    return { isValid: false, error: 'Nickname must be at least 1 character long' };
  }

  if (trimmedNickname.length > 30) {
    return { isValid: false, error: 'Nickname must be 30 characters or less' };
  }

  // Check for invalid characters (optional - can be customized)
  const invalidChars = /[<>\"'&]/;
  if (invalidChars.test(trimmedNickname)) {
    return { isValid: false, error: 'Nickname contains invalid characters' };
  }

  return { isValid: true };
};

// Profile URL validation
export const validateProfileUrl = (url: string): ValidationResult => {
  if (!url || !url.trim()) {
    return { isValid: true }; // Profile URL is optional
  }

  const trimmedUrl = url.trim();

  // Basic URL format validation
  try {
    const urlObj = new URL(trimmedUrl);
    
    // Check if it's HTTP or HTTPS
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return { isValid: false, error: 'Profile image URL must use HTTP or HTTPS protocol' };
    }

    // Check for common image extensions (optional)
    const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg)$/i;
    const pathname = urlObj.pathname.toLowerCase();
    
    // Allow URLs without extensions (some services don't use file extensions)
    // But if there's an extension, it should be an image format
    if (pathname.includes('.') && !imageExtensions.test(pathname)) {
      return { 
        isValid: false, 
        error: 'Profile image URL should point to an image file (jpg, jpeg, png, gif, webp, svg)' 
      };
    }

    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: 'Please enter a valid URL' };
  }
};

// Combined user info validation
export const validateUserInfo = (nickname: string, profileUrl?: string): ValidationResult => {
  const nicknameValidation = validateNickname(nickname);
  if (!nicknameValidation.isValid) {
    return nicknameValidation;
  }

  if (profileUrl) {
    const profileUrlValidation = validateProfileUrl(profileUrl);
    if (!profileUrlValidation.isValid) {
      return profileUrlValidation;
    }
  }

  return { isValid: true };
};

// Sanitize user input
export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>\"'&]/g, '');
};

// Channel URL validation (for backend use)
export const validateChannelUrl = (channelUrl: string): ValidationResult => {
  if (!channelUrl || !channelUrl.trim()) {
    return { isValid: false, error: 'Channel URL is required' };
  }

  const trimmedUrl = channelUrl.trim();

  if (trimmedUrl.length < 1) {
    return { isValid: false, error: 'Channel URL cannot be empty' };
  }

  if (trimmedUrl.length > 255) {
    return { isValid: false, error: 'Channel URL is too long' };
  }

  return { isValid: true };
};

// User ID validation
export const validateUserId = (userId: string): ValidationResult => {
  if (!userId || !userId.trim()) {
    return { isValid: false, error: 'User ID is required' };
  }

  const trimmedUserId = userId.trim();

  if (trimmedUserId.length < 1) {
    return { isValid: false, error: 'User ID cannot be empty' };
  }

  if (trimmedUserId.length > 255) {
    return { isValid: false, error: 'User ID is too long' };
  }

  // Basic alphanumeric and common characters validation
  const validUserIdPattern = /^[a-zA-Z0-9._-]+$/;
  if (!validUserIdPattern.test(trimmedUserId)) {
    return { 
      isValid: false, 
      error: 'User ID can only contain letters, numbers, dots, underscores, and hyphens' 
    };
  }

  return { isValid: true };
};
