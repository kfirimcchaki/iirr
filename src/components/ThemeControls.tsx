'use client';

import React from 'react';
import { useThemeStore, ThemeState } from '@/store/useThemeStore';
import { THEME_CATEGORIES } from '@/constants/theme';
import { ChromePicker } from 'react-color';

interface ThemeControlsProps {
  categoryKey: keyof typeof THEME_CATEGORIES;
}

export const ThemeControls: React.FC<ThemeControlsProps> = ({ categoryKey }) => {
  const category = THEME_CATEGORIES[categoryKey];
  const { colors, numbers, booleans, strings, updateColor, updateNumber, updateBoolean, updateString } = useThemeStore();

  return (
    <div className="space-y-8 p-6 overflow-y-auto h-full">
      <h2 className="text-2xl font-bold text-white mb-6">{category.label}</h2>
      
      {category.groups.map((group, idx) => (
        <div key={idx} className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            {group.label}
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {group.keys.map((key) => {
              // Color Picker
              if (colors[key] !== undefined) {
                return (
                  <div key={key} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg border border-gray-700">
                    <span className="text-sm text-gray-300 font-mono">{key.replace('--', '')}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 font-mono">{colors[key]}</span>
                      <div className="relative">
                        <div 
                          className="w-6 h-6 rounded border border-gray-600 cursor-pointer" 
                          style={{ backgroundColor: colors[key] }}
                          onClick={() => {
                            // Since ChromePicker is a portal, we might need a state to toggle it
                            // For now, I'll use a simple input[type="color"] for simplicity and robustness 
                            // unless I implement a proper picker modal.
                          }}
                        />
                        <input 
                          type="color" 
                          value={colors[key]} 
                          onChange={(e) => updateColor(key, e.target.value)}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                );
              }

              // Number Input
              if (numbers[key] !== undefined) {
                return (
                  <div key={key} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg border border-gray-700">
                    <span className="text-sm text-gray-300 font-mono">{key.replace('--', '')}</span>
                    <div className="flex items-center gap-3">
                      <input 
                        type="number" 
                        value={numbers[key]} 
                        onChange={(e) => updateNumber(key, parseFloat(e.target.value) || 0)}
                        className="w-20 px-2 py-1 bg-gray-900 text-white text-sm rounded border border-gray-600 focus:outline-none focus:border-blue-500"
                      />
                      <span className="text-xs text-gray-500 font-mono">px/deg</span>
                    </div>
                  </div>
                );
              }

              // Boolean Toggle
              if (booleans[key] !== undefined) {
                return (
                  <div key={key} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg border border-gray-700">
                    <span className="text-sm text-gray-300 font-mono">{key}</span>
                    <button 
                      onClick={() => updateBoolean(key, !booleans[key])}
                      className={`w-12 h-6 rounded-full transition-colors relative ${booleans[key] ? 'bg-blue-500' : 'bg-gray-600'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${booleans[key] ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                );
              }

              // String Input
              if (strings[key] !== undefined) {
                return (
                  <div key={key} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg border border-gray-700">
                    <span className="text-sm text-gray-300 font-mono">{key.replace('--', '')}</span>
                    <input 
                      type="text" 
                      value={strings[key]} 
                      onChange={(e) => updateString(key, e.target.value)}
                      className="w-48 px-2 py-1 bg-gray-900 text-white text-sm rounded border border-gray-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
