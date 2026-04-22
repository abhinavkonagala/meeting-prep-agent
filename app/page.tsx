'use client';

import { useState } from 'react';
import MeetingForm from '@/components/MeetingForm';
import MeetingBriefDisplay from '@/components/MeetingBriefDisplay';
import { MeetingBrief } from '@/lib/types';

export default function Home() {
  const [brief, setBrief] = useState<MeetingBrief | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateBrief = async (formData: {
    title: string;
    attendees: string[];
    objective: string;
    additionalContext: string;
  }) => {
    setLoading(true);
    setError(null);
    setBrief(null);

    try {
      const response = await fetch('/api/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate meeting brief');
      }

      const data: MeetingBrief = await response.json();
      setBrief(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Meeting Prep Agent</h1>
          <p className="text-slate-300 text-lg">
            Get AI-powered meeting briefs in seconds. Enter meeting details and Claude will generate a complete brief.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <MeetingForm onSubmit={handleGenerateBrief} loading={loading} />
          </div>

          <div>
            {error && (
              <div className="bg-red-900/30 border border-red-700 rounded-lg p-6 text-red-200">
                <p className="font-semibold mb-2">Error</p>
                <p>{error}</p>
              </div>
            )}

            {loading && (
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-8 text-center">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
                <p className="text-slate-300 mt-4">Generating your meeting brief...</p>
              </div>
            )}

            {brief && <MeetingBriefDisplay brief={brief} />}
          </div>
        </div>
      </div>
    </main>
  );
}
