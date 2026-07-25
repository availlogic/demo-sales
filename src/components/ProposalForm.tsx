import React from 'react';
import { ProposalContext } from '../types';

interface ProposalFormProps {
  data: Partial<ProposalContext>;
  onChange: (fields: Partial<ProposalContext>) => void;
  errors: Record<string, string>;
}

export const ProposalForm: React.FC<ProposalFormProps> = ({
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
          placeholder="e.g. Emma Watson"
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
          placeholder="e.g. Vanguard Tech"
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.companyName ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
      </div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="projectSummary" className="block text-sm font-medium text-slate-700">
            Project Summary <span className="text-red-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {(data.projectSummary || '').length}/400
          </span>
        </div>
        <textarea
          id="projectSummary"
          rows={3}
          maxLength={400}
          value={data.projectSummary || ''}
          onChange={(e) => onChange({ projectSummary: e.target.value })}
          placeholder="e.g. Enterprise cloud migration and zero-trust security architecture..."
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.projectSummary ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.projectSummary && <p className="text-xs text-red-500 mt-1">{errors.projectSummary}</p>}
      </div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="keyBenefits" className="block text-sm font-medium text-slate-700">
            Key Benefits <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <span className="text-xs text-slate-400">
            {(data.keyBenefits || '').length}/300
          </span>
        </div>
        <textarea
          id="keyBenefits"
          rows={2}
          maxLength={300}
          value={data.keyBenefits || ''}
          onChange={(e) => onChange({ keyBenefits: e.target.value })}
          placeholder="e.g. 99.99% SLA uptime, 40% reduction in infrastructure costs..."
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="budgetRange" className="block text-sm font-medium text-slate-700 mb-1">
          Budget Range <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <input
          id="budgetRange"
          type="text"
          value={data.budgetRange || ''}
          onChange={(e) => onChange({ budgetRange: e.target.value })}
          placeholder="e.g. £45,000 - £60,000"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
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
          placeholder="e.g. 3-month implementation starting Q4"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="md:col-span-2">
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
