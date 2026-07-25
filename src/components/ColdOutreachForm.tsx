import React from 'react';
import { ColdOutreachContext, IndustryOption, DesiredActionOption } from '../types';

interface ColdOutreachFormProps {
  data: Partial<ColdOutreachContext>;
  onChange: (fields: Partial<ColdOutreachContext>) => void;
  errors: Record<string, string>;
}

const INDUSTRIES: IndustryOption[] = [
  'Technology',
  'Healthcare',
  'Finance',
  'Retail',
  'Manufacturing',
  'Professional Services',
  'Other',
];

const DESIRED_ACTIONS: DesiredActionOption[] = [
  'Book a meeting',
  'Start a free trial',
  'View a demo',
  'Request a proposal',
];

export const ColdOutreachForm: React.FC<ColdOutreachFormProps> = ({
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
          placeholder="e.g. Sarah Chen"
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.prospectName ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.prospectName && <p className="text-xs text-red-500 mt-1">{errors.prospectName}</p>}
      </div>

      <div>
        <label htmlFor="prospectTitle" className="block text-sm font-medium text-slate-700 mb-1">
          Prospect Title <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <input
          id="prospectTitle"
          type="text"
          value={data.prospectTitle || ''}
          onChange={(e) => onChange({ prospectTitle: e.target.value })}
          placeholder="e.g. Head of Operations"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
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
          placeholder="e.g. Meridian Logistics"
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.companyName ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
      </div>

      <div>
        <label htmlFor="industry" className="block text-sm font-medium text-slate-700 mb-1">
          Industry <span className="text-red-500">*</span>
        </label>
        <select
          id="industry"
          value={data.industry || 'Manufacturing'}
          onChange={(e) => onChange({ industry: e.target.value as IndustryOption })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          {INDUSTRIES.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="productService" className="block text-sm font-medium text-slate-700">
            Product/Service Description <span className="text-red-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {(data.productService || '').length}/300
          </span>
        </div>
        <textarea
          id="productService"
          rows={3}
          maxLength={300}
          value={data.productService || ''}
          onChange={(e) => onChange({ productService: e.target.value })}
          placeholder="e.g. AI-powered workflow automation that eliminates manual data entry..."
          className={`w-full px-3 py-2 border rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.productService ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
          }`}
        />
        {errors.productService && <p className="text-xs text-red-500 mt-1">{errors.productService}</p>}
      </div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="valueProposition" className="block text-sm font-medium text-slate-700">
            Key Value Proposition <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <span className="text-xs text-slate-400">
            {(data.valueProposition || '').length}/200
          </span>
        </div>
        <textarea
          id="valueProposition"
          rows={2}
          maxLength={200}
          value={data.valueProposition || ''}
          onChange={(e) => onChange({ valueProposition: e.target.value })}
          placeholder="e.g. Reduce order processing time by 70% and eliminate supply chain errors..."
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="desiredAction" className="block text-sm font-medium text-slate-700 mb-1">
          Desired Action <span className="text-red-500">*</span>
        </label>
        <select
          id="desiredAction"
          value={data.desiredAction || 'Book a meeting'}
          onChange={(e) => onChange({ desiredAction: e.target.value as DesiredActionOption })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          {DESIRED_ACTIONS.map((action) => (
            <option key={action} value={action}>
              {action}
            </option>
          ))}
        </select>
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
