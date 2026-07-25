import React from 'react';

export const IntroBanner: React.FC = () => {
  return (
    <div className="bg-slate-50 border-b border-slate-200 py-8 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-3xl mx-auto space-y-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          AI Sales Outreach Email Generator
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Craft high-converting, personalized sales emails in seconds. Select a touchpoint scenario, customize target dialect, and generate 3 tailored tone variations instantly.
        </p>
      </div>
    </div>
  );
};
