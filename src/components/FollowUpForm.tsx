import React from 'react';
import { FollowUpContext } from '../types';

interface FollowUpFormProps {
  data: Partial<FollowUpContext>;
  onChange: (fields: Partial<FollowUpContext>) => void;
  errors: Record<string, string>;
}

export const FollowUpForm: React.FC<FollowUpFormProps> = ({
  data,
  onChange,
  errors,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label htmlFor="prospectName" className="block text-sm font-medium text-slate-700 mb-1">
          Prospect Name <span className="text-red-500">*</span>
        </label>
        <input
          id="prospectName"
          type="text"
          value={data.prospectName || ''}
          onChange={(e) => onChange({ prospectName: e.target.value })}
          placeholder="e.g. David Miller"
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.prospectName ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.prospectName && <p className="text-xs text-red-500 mt-1">{errors.prospectName}</p>}
      </div>

      <div>
        <label htmlFor="companyName" className="block text-sm font-medium text-slate-700 mb-1">
          Company Name <span className="text-red-500">*</span>
        </label>
        <input
          id="companyName"
          type="text"
          value={data.companyName || ''}
          onChange={(e) => onChange({ companyName: e.target.value })}
          placeholder="e.g. Apex Financial"
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.companyName ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
      </div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="meetingSummary" className="block text-sm font-medium text-slate-700">
            Meeting Summary <span className="text-red-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {(data.meetingSummary || '').length}/500
          </span>
        </div>
        <textarea
          id="meetingSummary"
          rows={3}
          maxLength={500}
          value={data.meetingSummary || ''}
          onChange={(e) => onChange({ meetingSummary: e.target.value })}
          placeholder="e.g. Discussed Q3 digital transformation goals, database latency issues, and security compliance..."
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.meetingSummary ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.meetingSummary && <p className="text-xs text-red-500 mt-1">{errors.meetingSummary}</p>}
      </div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="actionItems" className="block text-sm font-medium text-slate-700">
            Action Items <span className="text-red-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {(data.actionItems || '').length}/300
          </span>
        </div>
        <textarea
          id="actionItems"
          rows={2}
          maxLength={300}
          value={data.actionItems || ''}
          onChange={(e) => onChange({ actionItems: e.target.value })}
          placeholder="e.g. Send technical architecture deck, schedule 30-minute deep dive with engineering..."
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.actionItems ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.actionItems && <p className="text-xs text-red-500 mt-1">{errors.actionItems}</p>}
      </div>

      <div>
        <label htmlFor="timeline" className="block text-sm font-medium text-slate-700 mb-1">
          Timeline <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <input
          id="timeline"
          type="text"
          value={data.timeline || ''}
          onChange={(e) => onChange({ timeline: e.target.value })}
          placeholder="e.g. Follow up by Friday"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="senderName" className="block text-sm font-medium text-slate-700 mb-1">
          Sender Name <span className="text-red-500">*</span>
        </label>
        <input
          id="senderName"
          type="text"
          value={data.senderName || ''}
          onChange={(e) => onChange({ senderName: e.target.value })}
          placeholder="e.g. Alex Johnson"
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.senderName ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.senderName && <p className="text-xs text-red-500 mt-1">{errors.senderName}</p>}
      </div>
    </div>
  );
};
