'use client';

import React from 'react';
import { useThemeStore } from '@/store/useThemeStore';

export const Preview: React.FC = () => {
  const { colors, numbers, booleans, strings } = useThemeStore();

  // Construct the CSS variables string
  const variables = {
    ...colors,
    ...numbers.reduce((acc, [key, val]) => ({ ...acc, [key]: `${val}px` }), {}), // This is wrong, I need to iterate object
  };

  // Correct way to build the style object
  const style: React.CSSProperties = {
    ...colors,
    ...Object.entries(numbers).reduce((acc, [key, val]) => ({ ...acc, [key]: `${val}px` }), {}),
    ...Object.entries(strings).reduce((acc, [key, val]) => ({ ...acc, [key]: val }), {}),
  } as any;

  return (
    <div className="w-full h-full bg-gray-900 flex items-center justify-center p-8 overflow-hidden">
      <div 
        style={style} 
        className={`w-full max-w-5xl h-[600px] rounded-xl shadow-2xl overflow-hidden flex border border-gray-700 transition-all duration-200 ${booleans['enable-glassmorphism'] ? 'backdrop-blur-md bg-opacity-50' : ''}`}
      >
        {/* Server List */}
        {!booleans['hide-server-list'] && (
          <div 
            className="w-16 flex flex-col items-center py-3 gap-2" 
            style={{ backgroundColor: 'var(--server-list-bg)' }}
          >
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold cursor-pointer hover:rounded-xl transition-all">D</div>
            <div className="w-8 h-1 w-8 bg-gray-700 rounded-full" />
            <div className="w-12 h-12 bg-gray-700 rounded-3xl hover:rounded-xl transition-all cursor-pointer" />
            <div className="w-12 h-12 bg-gray-700 rounded-3xl hover:rounded-xl transition-all cursor-pointer" />
            <div className="w-12 h-12 bg-gray-700 rounded-3xl hover:rounded-xl transition-all cursor-pointer" />
          </div>
        )}

        {/* Channel List */}
        {!booleans['hide-member-list'] && (
          <div 
            className="w-60 flex flex-col" 
            style={{ backgroundColor: 'var(--bg-secondary)' }}
          >
            <div 
              className="h-12 flex items-center px-4 font-bold text-white shadow-sm" 
              style={{ backgroundColor: 'var(--header-bg)' }}
            >
              Server Name
            </div>
            <div className="flex-1 p-2 space-y-1 overflow-y-auto">
              <div className="text-xs font-semibold text-gray-500 uppercase px-2 mb-2">Text Channels</div>
              <div 
                className="px-2 py-1 rounded cursor-pointer flex items-center gap-2 text-gray-400 hover:bg-gray-700 transition-colors" 
                style={{ backgroundColor: 'var(--channel-active)', color: 'var(--text-primary)' }}
              >
                <span className="text-lg">#</span> general
              </div>
              <div className="px-2 py-1 rounded cursor-pointer flex items-center gap-2 text-gray-400 hover:bg-gray-700 transition-colors">
                <span className="text-lg">#</span> welcome
              </div>
              <div className="px-2 py-1 rounded cursor-pointer flex items-center gap-2 text-gray-400 hover:bg-gray-700 transition-colors">
                <span className="text-lg">#</span> rules
              </div>
            </div>
            {/* User Panel */}
            <div 
              className="h-14 flex items-center px-2 gap-2" 
              style={{ backgroundColor: 'var(--user-panel-bg)' }}
            >
              <div className={`w-8 h-8 rounded-full bg-gray-500 ${booleans['enable-rounded-avatars'] ? '' : 'rounded-lg'}`} />
              <div className="flex-1 overflow-hidden">
                <div className="text-xs font-bold text-white truncate">User Name</div>
                <div className="text-[10px] text-gray-400 truncate">#0001</div>
              </div>
            </div>
          </div>
        )}

        {/* Main Chat Area */}
        <div 
          className="flex-1 flex flex-col" 
          style={{ backgroundColor: 'var(--chat-bg)' }}
        >
          <div 
            className="h-12 flex items-center px-4 border-b justify-between" 
            style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--border-color)' }}
          >
            <div className="flex items-center gap-2 text-white font-bold">
              <span className="text-gray-400">#</span> general
            </div>
            <div className="flex gap-4 text-gray-400">
              <div className="w-5 h-5 rounded-full bg-gray-600" />
              <div className="w-5 h-5 rounded-full bg-gray-600" />
            </div>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-400 shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">User One</span>
                  <span className="text-xs text-gray-500">Today at 12:00 PM</span>
                </div>
                <div className="text-gray-300" style={{ color: 'var(--text-primary)' }}>
                  Hello! This is a preview of your custom Vencord theme.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-400 shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">User Two</span>
                  <span className="text-xs text-gray-500">Today at 12:01 PM</span>
                </div>
                <div className="text-gray-300" style={{ color: 'var(--text-primary)' }}>
                  Wow, it looks great! I love the colors.
                </div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4">
            <div 
              className="w-full h-11 rounded-lg px-4 flex items-center text-gray-400" 
              style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--border-color)', borderWidth: '1px', borderStyle: 'solid' }}
            >
              Message #general
            </div>
          </div>
        </div>

        {/* Member List */}
        {!booleans['hide-member-list'] && (
          <div 
            className="w-60 flex flex-col p-3 gap-4" 
            style={{ backgroundColor: 'var(--member-list-bg)' }}
          >
            <div className="text-xs font-semibold text-gray-500 uppercase px-2">Online — 2</div>
            <div className="flex items-center gap-3 px-2 py-1 rounded hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-blue-400" />
                <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-gray-800" />
              </div>
              <span className="text-sm text-white">User One</span>
            </div>
            <div className="flex items-center gap-3 px-2 py-1 rounded hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-green-400" />
                <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-gray-800" />
              </div>
              <span className="text-sm text-white">User Two</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
