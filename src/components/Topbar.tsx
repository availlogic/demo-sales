import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

export const Topbar: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a 
          href="https://availlogic.com" 
          className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none rounded"
          aria-label="AvailLogic Home"
        >
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">AvailLogic</span>
        </a>

        <div className="text-center font-bold text-lg text-slate-900 hidden sm:block">
          Outreach Generator
        </div>

        <a
          href="https://availlogic.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none rounded px-2 py-1"
        >
          <span>availlogic.com</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
};
