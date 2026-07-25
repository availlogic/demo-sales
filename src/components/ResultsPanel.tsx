import React, { useState } from 'react';
import { EmailVersion, ToneStyle } from '../types';
import { EmailTab } from './EmailTab';

interface ResultsPanelProps {
  versions: EmailVersion[];
  onRefine: (style: ToneStyle, instruction: string) => void;
  isRefining: boolean;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({
  versions,
  onRefine,
  isRefining,
}) => {
  const [activeStyle, setActiveStyle] = useState<ToneStyle>('professional');

  const activeVersion = versions.find((v) => v.style === activeStyle) || versions[0];

  const styles: { id: ToneStyle; label: string; desc: string }[] = [
    { id: 'professional', label: 'Professional', desc: 'Formal & structured' },
    { id: 'conversational', label: 'Conversational', desc: 'Warm & friendly' },
    { id: 'direct', label: 'Direct', desc: 'Concise & punchy' },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Step 3: Review Generated Email Drafts
        </h2>
      </div>

      {/* Underline-style Tabs */}
      <div className="border-b border-slate-200 overflow-x-auto scrollbar-none">
        <div className="flex space-x-6 min-w-max" role="tablist">
          {styles.map((s) => {
            const isActive = activeStyle === s.id;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStyle(s.id)}
                className={`pb-3 text-sm font-semibold transition-all relative focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none rounded-t ${
                  isActive
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>{s.label}</span>
                <span className="ml-1.5 text-xs font-normal text-slate-400">({s.desc})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab View */}
      {activeVersion && (
        <EmailTab
          version={activeVersion}
          onRefine={(instruction) => onRefine(activeStyle, instruction)}
          isRefining={isRefining}
        />
      )}
    </section>
  );
};
