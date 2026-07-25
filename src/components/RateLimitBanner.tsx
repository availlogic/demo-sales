import React from 'react';
import { AlertTriangle, ExternalLink } from 'lucide-react';

interface RateLimitBannerProps {
  message?: string;
  resetAt?: number;
}

export const RateLimitBanner: React.FC<RateLimitBannerProps> = ({
  message,
  resetAt,
}) => {
  const resetTimeString = resetAt
    ? new Date(resetAt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : 'the top of the hour';

  return (
    <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 shadow-sm space-y-3">
      <div className="flex items-start space-x-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-amber-900">
            Demo Rate Limit Reached
          </h3>
          <p className="text-xs text-amber-800 leading-relaxed">
            {message || 'You have reached the maximum allowed email generations (15/hour) for this demo session.'}
            {' '}Your quota will reset at <strong className="font-semibold">{resetTimeString}</strong>.
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between text-xs text-amber-900">
        <span>Need higher volume or enterprise API integration?</span>
        <a
          href="https://availlogic.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1 font-semibold text-indigo-700 hover:text-indigo-900"
        >
          <span>Contact AvailLogic</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
