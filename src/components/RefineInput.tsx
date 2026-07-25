import React, { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';

interface RefineInputProps {
  onSubmit: (instruction: string) => void;
  isSubmitting: boolean;
}

export const RefineInput: React.FC<RefineInputProps> = ({
  onSubmit,
  isSubmitting,
}) => {
  const [instruction, setInstruction] = useState('');

  const quickChips = [
    'Make it shorter',
    'Add a P.S. about our webinar',
    'Make it more urgent',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instruction.trim() || isSubmitting) return;
    onSubmit(instruction.trim());
    setInstruction('');
  };

  const handleChipClick = (chip: string) => {
    onSubmit(chip);
  };

  return (
    <div className="bg-indigo-50/40 border border-indigo-100 rounded-xl p-4 space-y-3">
      <div className="flex items-center space-x-2 text-indigo-700 font-semibold text-xs uppercase tracking-wider">
        <Sparkles className="w-4 h-4 text-indigo-600" />
        <span>Refine this draft with AI</span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="e.g. Make it shorter and add a P.S. about our upcoming webinar"
          disabled={isSubmitting}
          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:bg-slate-50"
        />
        <button
          type="submit"
          disabled={!instruction.trim() || isSubmitting}
          aria-label="Apply"
          className="inline-flex items-center space-x-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none shrink-0"
        >
          {isSubmitting ? (
            <Sparkles className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>Apply</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-xs text-slate-500">Quick ideas:</span>
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => handleChipClick(chip)}
            disabled={isSubmitting}
            className="px-2.5 py-1 bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 rounded-full text-xs font-medium text-slate-700 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
};
