'use client';

import { useState } from 'react';

interface MeetingFormProps {
  onSubmit: (data: {
    title: string;
    attendees: string[];
    objective: string;
    additionalContext: string;
  }) => void;
  loading: boolean;
}

export default function MeetingForm({ onSubmit, loading }: MeetingFormProps) {
  const [title, setTitle] = useState('');
  const [attendeeInput, setAttendeeInput] = useState('');
  const [objective, setObjective] = useState('');
  const [additionalContext, setAdditionalContext] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const attendees = attendeeInput
      .split(',')
      .map(email => email.trim())
      .filter(email => email.length > 0);

    if (!title.trim() || attendees.length === 0 || !objective.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit({
      title: title.trim(),
      attendees,
      objective: objective.trim(),
      additionalContext: additionalContext.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-700/50 rounded-lg p-8 border border-slate-600">
      <h2 className="text-2xl font-bold text-white mb-6">Meeting Details</h2>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Meeting Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Q2 Product Roadmap Sync"
            className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Attendee Emails * (comma-separated)
          </label>
          <textarea
            value={attendeeInput}
            onChange={(e) => setAttendeeInput(e.target.value)}
            placeholder="john@example.com, jane@example.com"
            className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            rows={3}
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Meeting Objective *
          </label>
          <textarea
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            placeholder="What do you want to accomplish in this meeting?"
            className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            rows={3}
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Additional Context
          </label>
          <textarea
            value={additionalContext}
            onChange={(e) => setAdditionalContext(e.target.value)}
            placeholder="Any relevant links, deal stage, or prior context..."
            className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            rows={3}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-medium rounded-lg transition-colors mt-2"
        >
          {loading ? 'Generating...' : 'Generate Meeting Brief'}
        </button>
      </div>
    </form>
  );
}
