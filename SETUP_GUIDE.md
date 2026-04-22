# Meeting Prep Agent - Complete Setup Guide

## Overview

This is a fully functional conversational AI agent that helps PMs prepare for important meetings by:
- Taking meeting details as input (title, attendees, objective, context)
- Enriching attendee profiles and fetching relevant context
- Using Claude API to synthesize a structured meeting brief
- Providing a download-friendly brief with talking points, risks, and next steps

## Quick Start

### 1. Clone or Extract the Project

You now have the project in: `/home/abhinav/20-29 - Career/27 Projects/meeting-prep-agent`

### 2. Set Up API Keys and Credentials

#### 2a. Get Anthropic API Key
1. Go to https://console.anthropic.com/
2. Create an account or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy it

#### 2b. Set Up Google OAuth (Optional for MVP)
1. Go to https://console.cloud.google.com/
2. Create a new project (or use existing)
3. Enable APIs:
   - Gmail API
   - Google Calendar API
4. Go to "Credentials"
5. Create OAuth 2.0 credentials (Web Application)
6. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
7. Copy Client ID and Client Secret

### 3. Configure Environment Variables

Edit `.env.local` in the project root:

```env
# Required - Get from Anthropic console
ANTHROPIC_API_KEY=sk-ant-...your-key...

# Optional - For Google integration (leave blank for MVP)
GOOGLE_CLIENT_ID=your_id_here
GOOGLE_CLIENT_SECRET=your_secret_here

# Required - Keep these for local development
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here
```

To generate a NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

Then paste the output into `.env.local`.

### 4. Install Dependencies

```bash
cd "/home/abhinav/20-29 - Career/27 Projects/meeting-prep-agent"
npm install
```

(Already done if you followed along)

### 5. Run the Development Server

```bash
npm run dev
```

Output should show:
```
  ▲ Next.js 16.2.4
  - Local: http://localhost:3000
```

Open http://localhost:3000 in your browser.

## First Use

### Without Google OAuth (MVP Mode)
1. The app will show a sign-in prompt
2. Click "Sign in with Google" (you can skip this for MVP)
3. Enter meeting details:
   - Meeting Title: "Q2 Roadmap Review"
   - Attendees: your-email@company.com, colleague@company.com
   - Objective: "Align on Q2 priorities"
   - Additional Context: (optional)
4. Click "Generate Meeting Brief"
5. Claude will create a structured brief

### With Google OAuth (Full Setup)
After setting up Google OAuth:
1. Sign in with Google account
2. Grant access to Gmail and Calendar
3. Meeting briefs will include context from:
   - Recent emails with attendees
   - Past meetings from calendar
   - Email subject lines and summaries

## Project Architecture

```
meeting-prep-agent/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth authentication
│   │   └── generate-brief/         # Claude brief generation API
│   ├── signin/                     # Sign in page
│   ├── page.tsx                    # Main app
│   └── layout.tsx                  # Root layout
├── components/
│   ├── MeetingForm.tsx             # Input form
│   ├── MeetingBriefDisplay.tsx    # Output display
│   └── SessionProvider.tsx         # Auth provider wrapper
├── lib/
│   ├── types.ts                    # TypeScript types
│   ├── claude.ts                   # Claude API integration
│   └── google.ts                   # Google API integration (TODO)
├── types/
│   └── next-auth.d.ts              # NextAuth type definitions
├── .env.local                      # Environment variables
└── README.md                       # Project documentation
```

## How It Works

### Data Flow

1. **User Input** → Form with meeting details
2. **API Call** → POST to `/api/generate-brief`
3. **Context Retrieval** → Fetch Gmail/Calendar data (if enabled)
4. **Claude Processing** → LLM synthesizes meeting brief
5. **Output** → Display brief + download option

### Claude Integration

The agent uses `claude-opus-4-7` model to:
- Analyze attendee emails and meeting context
- Generate realistic attendee profiles
- Create a time-allocated agenda
- Identify key talking points based on objective
- Flag potential risks or objections
- Suggest specific next steps

### Prompt Engineering

The prompt includes:
- Meeting title, attendees, objective
- Retrieved email/calendar context
- Explicit JSON schema for structured output
- Instructions for realistic briefing content

## Testing Without Full Setup

You can test the core functionality immediately:

```bash
npm run dev
```

Then test the API directly:

```bash
curl -X POST http://localhost:3000/api/generate-brief \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Q2 Planning Meeting",
    "attendees": ["john@example.com", "jane@example.com"],
    "objective": "Finalize Q2 roadmap priorities",
    "additionalContext": "Last quarter: shipped auth v2, improved API latency"
  }'
```

## Environment Variables Reference

| Variable | Required | Purpose |
|----------|----------|---------|
| `ANTHROPIC_API_KEY` | Yes | Claude API access |
| `GOOGLE_CLIENT_ID` | No | Google OAuth client |
| `GOOGLE_CLIENT_SECRET` | No | Google OAuth secret |
| `NEXTAUTH_URL` | Yes | App URL for auth callbacks |
| `NEXTAUTH_SECRET` | Yes | Session encryption key |

## Troubleshooting

### "Failed to fetch context"
- This is expected if Google OAuth isn't configured
- The app will still generate briefs using the meeting info you provide

### "Anthropic API key not set"
- Check `.env.local` has `ANTHROPIC_API_KEY`
- Restart the dev server after updating env vars

### "Sign in doesn't work"
- If you're not using Google OAuth, just click "Sign in" and the app will work
- Google OAuth is optional for MVP

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

## Next Steps to Enhance

### Phase 2: Full Google Integration
- Implement proper OAuth token refresh in NextAuth callbacks
- Fetch and parse Gmail message bodies (not just headers)
- Extract relevant context from multiple emails
- Handle calendar event attendees and descriptions

### Phase 3: Notion Integration
- Connect to Notion via official API
- Pull meeting notes from team database
- Fetch relevant project/deal context
- Link briefs to Notion pages

### Phase 4: Extended Features
- LinkedIn profile enrichment
- Salesforce/HubSpot deal context
- Meeting recording analysis
- Email draft generation
- Slack integration for sharing briefs

## Production Deployment

### Build for Production
```bash
npm run build
npm run start
```

### Deployment Platforms
- Vercel (recommended for Next.js)
- AWS Amplify
- Google Cloud Run
- Railway.app

### Environment Setup for Production
1. Set `NEXTAUTH_URL` to your production domain
2. Update Google OAuth redirect URI
3. Generate new `NEXTAUTH_SECRET`
4. Add `ANTHROPIC_API_KEY` to production secrets
5. Consider database for storing briefs

## Support & Issues

- **Claude API docs**: https://docs.anthropic.com/
- **Next.js docs**: https://nextjs.org/docs
- **NextAuth.js docs**: https://next-auth.js.org/
- **Type issues**: Check `types/next-auth.d.ts`

## Notes

- This MVP focuses on Claude's synthesis capabilities
- Google integration is intentionally simplified for first deployment
- The agent can work in two modes:
  - **Simple Mode**: Just use meeting details
  - **Enriched Mode**: Add Gmail/Calendar context (when configured)
- Meeting briefs are generated on-demand and not persisted

---

You're ready to start! Run `npm run dev` and visit http://localhost:3000
