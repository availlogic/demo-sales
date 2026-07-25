import React, { useState } from 'react';
import { Topbar } from './components/Topbar';
import { IntroBanner } from './components/IntroBanner';
import { StepIndicator } from './components/StepIndicator';
import { ScenarioSelector } from './components/ScenarioSelector';
import { ContextForm } from './components/ContextForm';
import { ResultsPanel } from './components/ResultsPanel';
import { RateLimitBanner } from './components/RateLimitBanner';
import { ScenarioType, EmailVersion, ToneStyle, GenerateRequest } from './types';
import { generateEmails, refineEmail, ApiCustomError } from './utils/api';
import { useIframeAutoHeight } from './hooks/useIframeAutoHeight';
import { RotateCcw } from 'lucide-react';

export const App: React.FC = () => {
  useIframeAutoHeight();

  const [selectedScenario, setSelectedScenario] = useState<ScenarioType | null>(null);
  const [generatedVersions, setGeneratedVersions] = useState<EmailVersion[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const [rateLimitState, setRateLimitState] = useState<{
    exceeded: boolean;
    message?: string;
    resetAt?: number;
  }>({ exceeded: false });

  const [lastPayload, setLastPayload] = useState<GenerateRequest | null>(null);

  const currentStep: 1 | 2 | 3 = generatedVersions ? 3 : selectedScenario ? 2 : 1;

  const handleScenarioSelect = (scenario: ScenarioType) => {
    setSelectedScenario(scenario);
    setGeneratedVersions(null);
  };

  const handleGenerate = async (payload: GenerateRequest) => {
    setIsLoading(true);
    setRateLimitState({ exceeded: false });
    setLastPayload(payload);

    try {
      const { data } = await generateEmails(payload);
      setGeneratedVersions(data.versions);
    } catch (err: any) {
      if (err instanceof ApiCustomError && err.status === 429) {
        setRateLimitState({
          exceeded: true,
          message: err.message,
          resetAt: err.resetAt,
        });
      } else {
        alert(err.message || 'Generation failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (style: ToneStyle, instruction: string) => {
    if (!generatedVersions || !lastPayload) return;

    const currentVersion = generatedVersions.find((v) => v.style === style);
    if (!currentVersion) return;

    setIsRefining(true);
    setRateLimitState({ exceeded: false });

    try {
      const { data: refinedVersion } = await refineEmail({
        currentEmail: {
          subject: currentVersion.subject,
          body: currentVersion.body,
        },
        refinementInstruction: instruction,
        style,
        dialect: lastPayload.dialect,
        originalContext: lastPayload.context as any,
      });

      setGeneratedVersions((prev) =>
        prev
          ? prev.map((v) => (v.style === style ? refinedVersion : v))
          : [refinedVersion]
      );
    } catch (err: any) {
      if (err instanceof ApiCustomError && err.status === 429) {
        setRateLimitState({
          exceeded: true,
          message: err.message,
          resetAt: err.resetAt,
        });
      } else {
        alert(err.message || 'Refinement failed. Please try again.');
      }
    } finally {
      setIsRefining(false);
    }
  };

  const handleStartOver = () => {
    setSelectedScenario(null);
    setGeneratedVersions(null);
    setRateLimitState({ exceeded: false });
    setLastPayload(null);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Topbar />
      <IntroBanner />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Step Progress Stepper */}
        <StepIndicator currentStep={currentStep} />

        {/* Rate Limit Banner when 429 occurs */}
        {rateLimitState.exceeded && (
          <RateLimitBanner
            message={rateLimitState.message}
            resetAt={rateLimitState.resetAt}
          />
        )}

        {/* Step 1: Scenario Selector */}
        <ScenarioSelector
          selectedScenario={selectedScenario}
          onSelect={handleScenarioSelect}
        />

        {/* Step 2: Context Form (when scenario is selected) */}
        {selectedScenario && !generatedVersions && (
          <ContextForm
            scenario={selectedScenario}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
        )}

        {/* Step 3: Results Panel (when versions generated) */}
        {generatedVersions && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleStartOver}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Over</span>
              </button>
            </div>

            <ResultsPanel
              versions={generatedVersions}
              onRefine={handleRefine}
              isRefining={isRefining}
            />
          </div>
        )}
      </main>

      <footer className="bg-slate-50 border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500">
        <p>© 2026 AvailLogic Showcase. All rights reserved. Zero data retention policy strictly enforced.</p>
      </footer>
    </div>
  );
};

export default App;
