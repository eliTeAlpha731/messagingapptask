'use client';

import React, { useState, useEffect } from 'react';

export default function TestPage() {
  const [logs, setLogs] = useState<string[]>([]);
  const [appId, setAppId] = useState<string>('');
  const [userId, setUserId] = useState<string>('');

  useEffect(() => {
    // Capture console logs
    const originalLog = console.log;
    const originalError = console.error;
    const originalWarn = console.warn;

    console.log = (...args) => {
      setLogs(prev => [...prev, `LOG: ${args.join(' ')}`]);
      originalLog(...args);
    };

    console.error = (...args) => {
      setLogs(prev => [...prev, `ERROR: ${args.join(' ')}`]);
      originalError(...args);
    };

    console.warn = (...args) => {
      setLogs(prev => [...prev, `WARN: ${args.join(' ')}`]);
      originalWarn(...args);
    };

    // Load environment variables
    setAppId(process.env.NEXT_PUBLIC_SENDBIRD_APP_ID || '');
    setUserId(process.env.NEXT_PUBLIC_SENDBIRD_USER_ID || '');

    return () => {
      console.log = originalLog;
      console.error = originalError;
      console.warn = originalWarn;
    };
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Sendbird Test Page</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-lg font-semibold mb-2">Environment Variables</h2>
          <div className="space-y-2 text-sm">
            <div><strong>App ID:</strong> {appId || 'Not set'}</div>
            <div><strong>User ID:</strong> {userId || 'Not set'}</div>
          </div>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-lg font-semibold mb-2">Package Info</h2>
          <div className="space-y-2 text-sm">
            <div><strong>Next.js:</strong> 15.5.3</div>
            <div><strong>@sendbird/chat:</strong> ^4.19.9</div>
            <div><strong>@sendbird/uikit-react:</strong> ^3.14.0</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-black text-green-400 p-4 rounded font-mono text-sm max-h-96 overflow-y-auto">
        <h2 className="text-white text-lg font-semibold mb-2">Console Logs</h2>
        {logs.length === 0 ? (
          <div className="text-gray-400">No logs yet...</div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="mb-1">
              {log}
            </div>
          ))
        )}
      </div>

      <div className="mt-6">
        <button
          onClick={() => setLogs([])}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Clear Logs
        </button>
        
        <button
          onClick={() => window.location.href = '/'}
          className="ml-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Go to Main App
        </button>
      </div>
    </div>
  );
}
