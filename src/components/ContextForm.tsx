import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Wand2 } from 'lucide-react';
import { ScenarioType, Dialect, GenerateRequest } from '../types';
import { getExampleData } from '../data/exampleData';
import { ColdOutreachForm } from './ColdOutreachForm';
import { FollowUpForm } from './FollowUpForm';
import { ProposalForm } from './ProposalForm';

interface ContextFormProps {
  scenario: ScenarioType;
  onSubmit: (payload: GenerateRequest) => void;
  isLoading: boolean;
}

export const ContextForm: React.FC<ContextFormProps> = ({
  scenario,
  onSubmit,
  isLoading,
}) => {
  const [dialect, setDialect] = useState<Dialect>('en-GB');
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form data when scenario changes
  useEffect(() => {
    setFormData({});
    setErrors({});
  }, [scenario]);

  const handleFieldChange = (fields: Record<string, any>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
    // Clear errors for modified fields
    const updatedErrors = { ...errors };
    Object.keys(fields).forEach((key) => {
      delete updatedErrors[key];
    });
    setErrors(updatedErrors);
  };

  const handlePreFill = () => {
    const example = getExampleData(scenario, dialect);
    setFormData(example);
    setErrors({});
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (scenario === 'cold-outreach') {
      if (!formData.prospectName?.trim()) newErrors.prospectName = 'Prospect Name is required';
      if (!formData.companyName?.trim()) newErrors.companyName = 'Company Name is required';
      if (!formData.productService?.trim()) newErrors.productService = 'Product/Service description is required';
      if (!formData.senderName?.trim()) newErrors.senderName = 'Sender Name is required';
    } else if (scenario === 'meeting-followup') {
      if (!formData.prospectName?.trim()) newErrors.prospectName = 'Prospect Name is required';
      if (!formData.companyName?.trim()) newErrors.companyName = 'Company Name is required';
      if (!formData.meetingSummary?.trim()) newErrors.meetingSummary = 'Meeting Summary is required';
      if (!formData.actionItems?.trim()) newErrors.actionItems = 'Action Items are required';
      if (!formData.senderName?.trim()) newErrors.senderName = 'Sender Name is required';
    } else if (scenario === 'proposal-cover') {
      if (!formData.prospectName?.trim()) newErrors.prospectName = 'Prospect Name is required';
      if (!formData.companyName?.trim()) newErrors.companyName = 'Company Name is required';
      if (!formData.projectSummary?.trim()) newErrors.projectSummary = 'Project Summary is required';
      if (!formData.senderName?.trim()) newErrors.senderName = 'Sender Name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      scenario,
      dialect,
      context: formData as any,
    });
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Step 2: Provide Prospect & Offering Context
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Fill in context details or click "Fill with Example Data" to evaluate immediately.
          </p>
        </div>

        {/* Dialect Selector */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <label className="text-xs font-medium text-slate-600 px-2">Dialect:</label>
          <label
            className={`flex items-center space-x-1 px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              dialect === 'en-GB' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <input
              type="radio"
              name="dialect"
              value="en-GB"
              checked={dialect === 'en-GB'}
              onChange={() => setDialect('en-GB')}
              className="sr-only"
            />
            <span>British English (en-GB)</span>
          </label>
          <label
            className={`flex items-center space-x-1 px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              dialect === 'en-US' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <input
              type="radio"
              name="dialect"
              value="en-US"
              checked={dialect === 'en-US'}
              onChange={() => setDialect('en-US')}
              className="sr-only"
            />
            <span>American English (en-US)</span>
          </label>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {scenario === 'cold-outreach' && (
          <ColdOutreachForm data={formData} onChange={handleFieldChange} errors={errors} />
        )}
        {scenario === 'meeting-followup' && (
          <FollowUpForm data={formData} onChange={handleFieldChange} errors={errors} />
        )}
        {scenario === 'proposal-cover' && (
          <ProposalForm data={formData} onChange={handleFieldChange} errors={errors} />
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handlePreFill}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-indigo-600 bg-white hover:bg-slate-50 hover:border-indigo-400 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            <Wand2 className="w-4 h-4 text-indigo-600" />
            <span>Fill with Example Data</span>
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 border border-transparent rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
          >
            {isLoading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Crafting 3 email versions...</span>
              </>
            ) : (
              <>
                <span>Generate Emails</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};
