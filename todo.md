# Meeting Prep Agent - Todo List

## 🟢 Completed
- [x] Core Claude API integration
- [x] Next.js + TypeScript setup
- [x] React UI with Tailwind CSS
- [x] Meeting form component
- [x] Brief output display with all sections
- [x] Download brief as text file
- [x] Build and basic testing

## 🔵 Phase 2: Google Integration (High Priority)

### OAuth Token Handling
- [ ] Implement NextAuth callbacks for OAuth token storage/refresh
- [ ] Handle token expiration and refresh
- [ ] Test Google OAuth flow end-to-end

### Gmail Integration
- [ ] Fetch recent emails from attendees
- [ ] Parse email bodies (not just headers)
- [ ] Extract relevant context and summaries
- [ ] Handle pagination for multiple emails
- [ ] Add error handling for invalid email addresses

### Google Calendar Integration
- [ ] Fetch past 30-60 days of events
- [ ] Filter by attendee participation
- [ ] Extract meeting notes and context
- [ ] Parse event descriptions for relevant info
- [ ] Identify patterns in past meetings with same attendees

## 🟡 Phase 3: Data Enrichment (Medium Priority)

### Notion Integration
- [ ] Set up Notion API client
- [ ] Fetch meeting notes database
- [ ] Search for attendee-related pages
- [ ] Extract project/deal context
- [ ] Link briefs to Notion pages

### CRM Integration (Salesforce/HubSpot)
- [ ] Add Salesforce OAuth
- [ ] Fetch account/deal information
- [ ] Get deal stage and pipeline context
- [ ] Extract customer relationship history
- [ ] Include account insights in brief

### LinkedIn Enrichment
- [ ] Research LinkedIn API options (or web scraping)
- [ ] Fetch attendee profiles
- [ ] Extract role, company, mutual connections
- [ ] Include professional context in brief

## 🟠 Phase 4: Features & Polish (Lower Priority)

### Caching & Performance
- [ ] Implement Redis caching for attendee profiles
- [ ] Cache past briefs for similar meetings
- [ ] Reduce API calls on repeated meetings
- [ ] Benchmark performance improvements

### Storage & History
- [ ] Add database (PostgreSQL/MongoDB)
- [ ] Store generated briefs
- [ ] Allow viewing past briefs
- [ ] Track meeting outcomes for feedback

### Advanced Features
- [ ] Email draft generation (auto-send to attendees)
- [ ] Slack integration (share briefs to workspace)
- [ ] Meeting recording analysis
- [ ] Post-meeting action tracking
- [ ] Brief customization (tone, length, format)

### Prompt Engineering
- [ ] A/B test different prompt variations
- [ ] Fine-tune talking points generation
- [ ] Improve risk identification accuracy
- [ ] Customize for different meeting types (sales, product, exec)

## 🚀 Deployment & DevOps

### Pre-Production
- [ ] Set up environment-specific configs
- [ ] Add comprehensive error logging
- [ ] Implement rate limiting
- [ ] Add API authentication/keys
- [ ] Security audit (auth, data handling, secrets)

### Production Deployment
- [ ] Deploy to Vercel (recommended for Next.js)
- [ ] Set up custom domain
- [ ] Configure production environment variables
- [ ] Set up monitoring and alerting
- [ ] Create runbook for common issues

### CI/CD
- [ ] Set up GitHub Actions for automated testing
- [ ] Auto-deploy on main branch push
- [ ] Add pre-commit hooks
- [ ] Implement code quality checks (ESLint, TypeScript)

## 📊 Metrics & Analytics

- [ ] Track API usage and costs
- [ ] Monitor Claude API latency
- [ ] User engagement metrics
- [ ] Brief generation success rate
- [ ] User feedback collection

## 🐛 Known Issues & Technical Debt

- [ ] Google API implementation is scaffolded but incomplete
- [ ] No error handling for Claude API failures
- [ ] No rate limiting on API endpoints
- [ ] No database persistence
- [ ] Auth only handles sign-in, no user profiles

## 📝 Documentation

- [x] Setup guide (SETUP_GUIDE.md)
- [x] API reference (API_REFERENCE.md)
- [x] README.md
- [ ] Architecture documentation
- [ ] Deployment guide
- [ ] Contributing guidelines
- [ ] Troubleshooting guide
- [ ] API endpoint examples

## 🎯 Success Criteria

- [ ] Generate brief in <3 seconds
- [ ] 95%+ success rate on brief generation
- [ ] Support 5+ data sources (Gmail, Calendar, Notion, CRM, LinkedIn)
- [ ] <2% error rate in production
- [ ] User satisfaction score >4.5/5

---

## Quick Commands

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm run start

# Testing (when tests added)
npm run test
```

## Current Branch: main
Last updated: 2026-04-21
