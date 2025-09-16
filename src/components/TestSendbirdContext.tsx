'use client';

import React from 'react';
import { useSendbirdStateContext } from '@sendbird/uikit-react';

const TestSendbirdContext: React.FC = () => {
  try {
    const context = useSendbirdStateContext();
    
    return (
      <div className="p-4 bg-green-50 border border-green-200 rounded-md">
        <h3 className="text-sm font-medium text-green-800 mb-2">✅ Sendbird Context Test</h3>
        <div className="text-xs text-green-700">
          <div>Context available: {context ? 'Yes' : 'No'}</div>
          <div>SDK available: {context?.stores?.sdkStore?.sdk ? 'Yes' : 'No'}</div>
          <div>Connection state: {context?.stores?.sdkStore?.sdk?.connectionState || 'Unknown'}</div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
        <h3 className="text-sm font-medium text-red-800 mb-2">❌ Sendbird Context Error</h3>
        <div className="text-xs text-red-700">
          Error: {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      </div>
    );
  }
};

export default TestSendbirdContext;