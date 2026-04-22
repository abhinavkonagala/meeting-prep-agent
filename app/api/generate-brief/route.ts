import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { generateMeetingBrief } from '@/lib/claude';
import { getGmailContext, getCalendarContext } from '@/lib/google';
import { MeetingInput } from '@/lib/types';
import { z } from 'zod';

const inputSchema = z.object({
  title: z.string().min(1),
  attendees: z.array(z.string().email()).min(1),
  objective: z.string().min(1),
  additionalContext: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = inputSchema.parse(body) as MeetingInput;

    // Fetch context from Gmail and Calendar
    const session = await getServerSession();

    const [gmailContext, calendarContext] = await Promise.all([
      getGmailContext(session, input.attendees),
      getCalendarContext(session, input.attendees),
    ]);

    const context = `${gmailContext}\n${calendarContext}`;

    // Generate meeting brief using Claude
    const brief = await generateMeetingBrief(input, context);

    return NextResponse.json(brief);
  } catch (error) {
    console.error('Error in generate-brief:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate meeting brief' },
      { status: 500 }
    );
  }
}
