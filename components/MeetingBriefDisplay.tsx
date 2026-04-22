'use client';

import { MeetingBrief } from '@/lib/types';

interface MeetingBriefDisplayProps {
  brief: MeetingBrief;
}

export default function MeetingBriefDisplay({ brief }: MeetingBriefDisplayProps) {
  const handleDownload = () => {
    const text = `MEETING BRIEF

ATTENDEE OVERVIEW
${brief.attendeeOverview
  .map(
    a => `
Name: ${a.name}
Email: ${a.email}
Role: ${a.role || 'N/A'}
Recent Interactions: ${a.recentInteractions || 'None'}
Relationship: ${a.relationship || 'N/A'}
`
  )
  .join('\n---\n')}

AGENDA
${brief.agenda.map(item => `• ${item.topic} (${item.duration} min)${item.owner ? ` - Owner: ${item.owner}` : ''}`).join('\n')}

TALKING POINTS
${brief.talkingPoints.map(point => `• ${point}`).join('\n')}

RISKS & OBJECTIONS
${brief.risks.map(risk => `• ${risk}`).join('\n')}

NEXT STEPS
${brief.nextSteps.map(step => `• ${step}`).join('\n')}`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meeting-brief.txt';
    a.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          onClick={handleDownload}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
        >
          Download Brief
        </button>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
        <h3 className="text-xl font-bold text-white mb-4">Attendee Overview</h3>
        <div className="space-y-4">
          {brief.attendeeOverview.map((attendee, idx) => (
            <div key={idx} className="bg-slate-800/50 rounded p-4 border border-slate-600">
              <p className="font-semibold text-white">{attendee.name}</p>
              <p className="text-slate-300 text-sm">{attendee.email}</p>
              {attendee.role && <p className="text-slate-400 text-sm mt-1">Role: {attendee.role}</p>}
              {attendee.relationship && <p className="text-slate-400 text-sm">Relationship: {attendee.relationship}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
        <h3 className="text-xl font-bold text-white mb-4">Suggested Agenda</h3>
        <div className="space-y-2">
          {brief.agenda.map((item, idx) => (
            <div key={idx} className="flex justify-between items-start text-slate-300">
              <span>{item.topic}</span>
              <span className="text-slate-400 text-sm">{item.duration} min</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
        <h3 className="text-xl font-bold text-white mb-4">Key Talking Points</h3>
        <ul className="space-y-2">
          {brief.talkingPoints.map((point, idx) => (
            <li key={idx} className="flex items-start text-slate-300">
              <span className="text-blue-400 mr-3">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
        <h3 className="text-xl font-bold text-white mb-4">Risks & Objections</h3>
        <ul className="space-y-2">
          {brief.risks.map((risk, idx) => (
            <li key={idx} className="flex items-start text-slate-300">
              <span className="text-red-400 mr-3">⚠</span>
              <span>{risk}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
        <h3 className="text-xl font-bold text-white mb-4">Recommended Next Steps</h3>
        <ul className="space-y-2">
          {brief.nextSteps.map((step, idx) => (
            <li key={idx} className="flex items-start text-slate-300">
              <span className="text-green-400 mr-3">→</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
