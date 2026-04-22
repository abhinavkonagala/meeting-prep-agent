# Meeting Prep Agent - API Reference

## Endpoints

### POST /api/generate-brief

Generates a meeting brief from provided meeting details.

**Authentication:** None required (for MVP)

**Request Body:**
```json
{
  "title": "string",
  "attendees": ["email1@example.com", "email2@example.com"],
  "objective": "string",
  "additionalContext": "string (optional)"
}
```

**Response:**
```json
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
```

## Example Requests

### Basic Meeting Brief
```bash
curl -X POST http://localhost:3000/api/generate-brief \
  -H "Content-Type: application/json" \
  -d '{"title":"Product Roadmap","attendees":["pm@company.com"],"objective":"Get approval"}'
```

## Integration Examples

### JavaScript
```javascript
async function generateBrief(meeting) {
  const response = await fetch('/api/generate-brief', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(meeting)
  });
  return response.json();
}
```

### Python
```python
import requests

response = requests.post(
  'http://localhost:3000/api/generate-brief',
  json={'title': 'Board Meeting', 'attendees': ['ceo@company.com'], 'objective': 'Q1 review'}
)
brief = response.json()
```

## Best Practices

1. Validate emails before sending
2. Keep objective focused
3. Provide additional context for better results
4. Handle timeouts gracefully (5-10 seconds)
5. Log requests for analytics
