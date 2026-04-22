import Anthropic from '@anthropic-ai/sdk';
import { MeetingInput, MeetingBrief } from './types';

const client = new Anthropic();

export async function generateMeetingBrief(
  input: MeetingInput,
  context: string
): Promise<MeetingBrief> {
  const prompt = `You are an expert meeting prep assistant. Based on the following meeting details and context, generate a structured meeting brief.

Meeting Details:
- Title: ${input.title}
- Attendees: ${input.attendees.join(', ')}
- Objective: ${input.objective}
- Additional Context: ${input.additionalContext || 'None provided'}

Relevant Context from Email & Calendar:
${context || 'No prior context found'}

Please provide a JSON response with the following structure (ensure valid JSON):
{
  "attendeeOverview": [
    {
      "name": "string",
      "email": "string",
      "role": "string",
      "recentInteractions": "string",
      "relationship": "string"
    }
  ],
  "agenda": [
    {
      "topic": "string",
      "duration": number,
      "owner": "string"
    }
  ],
  "talkingPoints": ["string"],
  "risks": ["string"],
  "nextSteps": ["string"]
}

Generate thoughtful, specific content based on the meeting objective and attendees. Allocate roughly 25-30 minutes for discussion and 5 minutes for next steps.`;

  try {
    const response = await client.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type');
    }

    // Extract JSON from the response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not extract JSON from response');
    }

    const brief = JSON.parse(jsonMatch[0]) as MeetingBrief;
    return brief;
  } catch (error) {
    console.error('Error generating meeting brief:', error);
    throw error;
  }
}
