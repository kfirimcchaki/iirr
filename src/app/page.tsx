'use client';

import React, { useState } from 'react';
import { ThemeControls } from '@/components/ThemeControls';
import { Preview } from '@/components/Preview';
import { CodeExport } from '@/components/CodeExport';
import { THEME_CATEGORIES } from '@/constants/theme';
import { useThemeStore } from '@/store/useThemeStore';
import { Palette, Layout, Sparkles, Package, RotateCcw } from 'lucide-react';

export default function ThemeMakerPage() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof THEME_CATEGORIES>('COLORS');
  const { resetTheme } = useThemeStore();

  const categories = [
    { key: 'COLORS', icon: Palette },
    { key: 'LAYOUT', icon: Layout },
    { key: 'EFFECTS', icon: Sparkles },
    { key: 'ADDONS', icon: Package },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col font-sans">
      {/* Header */}
      <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-900">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Palette className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Vencord <span className="text-blue-500">ThemeMaker</span></h1>
        </div>
        <button 
          onClick={() => {
            if(confirm('Are you sure you want to reset all settings?')) resetTheme();
          }}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Theme
        </button>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Categories */}
        <aside className="w-64 border-r border-gray-800 bg-gray-900 flex flex-col p-4 gap-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-4">Customization</p>
          {categories.map(({ key, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                activeCategory === key 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{THEME_CATEGORIES[key].label}</span>
            </button>
          ))}
        </aside>

        {/* Middle - Controls */}
        <section className="flex-1 flex flex-col bg-gray-950 overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <ThemeControls categoryKey={activeCategory} />
          </div>
          <div className="p-6 border-t border-gray-800 bg-gray-900">
            <CodeExport />
          </div>
        </section>

        {/* Right - Preview */}
        <aside className="w-1/3 border-l border-gray-800 bg-gray-900 overflow-hidden">
          <div className="p-4 border-b border-gray-800 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-400">Live Preview</h3>
            <span className="text-[10px] bg-gray-800 px-2 py-1 rounded text-gray-500 font-mono">MOCKUP MODE</span>
          </div>
          <div className="h-[calc(100vh-4rem)]">
            <Preview />
          </div>
        </aside>
      </main>
    </div>
  );
}
