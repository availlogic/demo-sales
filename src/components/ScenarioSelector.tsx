import React from 'react';
import { Mail, Calendar, FileText } from 'lucide-react';
import { ScenarioType } from '../types';
import { ScenarioCard } from './ScenarioCard';

interface ScenarioSelectorProps {
  selectedScenario: ScenarioType | null;
  onSelect: (scenario: ScenarioType) => void;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({
  selectedScenario,
  onSelect,
}) => {
  const scenarios = [
    {
      id: 'cold-outreach' as ScenarioType,
      title: 'Cold Outreach',
      subtitle: 'First contact with a new prospect',
      icon: <Mail className="w-5 h-5" />,
    },
    {
      id: 'meeting-followup' as ScenarioType,
      title: 'Post-Meeting Follow-up',
      subtitle: 'After a sales call or discovery meeting',
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      id: 'proposal-cover' as ScenarioType,
      title: 'Proposal Cover Email',
      subtitle: 'Send alongside a proposal document',
      icon: <FileText className="w-5 h-5" />,
    },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Step 1: Choose Sales Scenario
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarios.map((s) => (
          <ScenarioCard
            key={s.id}
            id={s.id}
            title={s.title}
            subtitle={s.subtitle}
            icon={s.icon}
            isSelected={selectedScenario === s.id}
            onClick={() => onSelect(s.id)}
          />
        ))}
      </div>
    </section>
  );
};
