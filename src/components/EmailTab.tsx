import React, { useState } from 'react';
import { Sparkles, Clock, FileText } from 'lucide-react';
import { EmailVersion } from '../types';
import { CopyButton } from './CopyButton';
import { RefineInput } from './RefineInput';

interface EmailTabProps {
  version: EmailVersion;
  onRefine: (instruction: string) => void;
  isRefining: boolean;
}

export const EmailTab: React.FC<EmailTabProps> = ({
  version,
  onRefine,
  isRefining,
}) => {
  const [showRefine, setShowRefine] = useState(false);

  return (
    <div className="space-y-4">
      {/* Email Output Container */}
      <div className="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
        {/* Subject Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Subject:</span>
            <h3 className="text-sm font-semibold text-slate-900">{version.subject}</h3>
          </div>
          <div className="flex items-center space-x-2">
            <CopyButton subject={version.subject} body={version.body} />
          </div>
        </div>

        {/* Body Text in JetBrains Mono */}
        <div className="p-5 font-mono text-sm text-slate-800 leading-relaxed whitespace-pre-wrap min-h-[160px]">
          {version.body}
        </div>

        {/* Metadata Footer */}
        <div className="bg-slate-50/70 border-t border-slate-200 px-5 py-2.5 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5" />
              <span>Words: {version.wordCount}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Read time: ~{version.readTimeSeconds}s</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowRefine(!showRefine)}
            className="inline-flex items-center space-x-1 font-medium text-indigo-600 hover:text-indigo-700 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none rounded px-1.5 py-0.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{showRefine ? 'Close Refine' : 'Refine with AI'}</span>
          </button>
        </div>
      </div>

      {/* Expandable Inline Refinement */}
      {showRefine && (
        <RefineInput onSubmit={onRefine} isSubmitting={isRefining} />
      )}
    </div>
  );
};
