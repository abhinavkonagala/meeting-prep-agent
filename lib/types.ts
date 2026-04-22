export interface MeetingInput {
  title: string;
  attendees: string[];
  objective: string;
  additionalContext?: string;
}

export interface AttendeeProfile {
  name: string;
  email: string;
  role?: string;
  recentInteractions?: string;
  relationship?: string;
}

export interface MeetingBrief {
  attendeeOverview: AttendeeProfile[];
  agenda: AgendaItem[];
  talkingPoints: string[];
  risks: string[];
  nextSteps: string[];
}

export interface AgendaItem {
  topic: string;
  duration: number;
  owner?: string;
}
