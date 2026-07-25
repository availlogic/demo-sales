import React from 'react';
import { ScenarioType } from '../types';

interface ScenarioCardProps {
  id: ScenarioType;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  title,
  subtitle,
  icon,
  isSelected,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left p-5 rounded-xl border transition-all duration-200 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${
        isSelected
          ? 'border-indigo-600 bg-indigo-50/50 shadow-md shadow-indigo-100/50 ring-1 ring-indigo-600'
          : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/50 shadow-sm'
      }`}
    >
      <div className="flex items-start space-x-4">
        <div
          className={`p-3 rounded-lg flex items-center justify-center shrink-0 ${
            isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {icon}
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold text-base text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 leading-normal">{subtitle}</p>
        </div>
      </div>
    </button>
  );
};
