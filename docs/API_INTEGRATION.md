# StayEase API Integration Guide

This document provides instructions on how to integrate the backend API with the frontend application.

## Base URL
The default backend URL for local development is:
`http://localhost:8000`

All endpoints are prefixed with `/api`.

---

## Endpoints

### 1. Send a Message
Sends a user message to the AI agent and receives a response.

- **URL**: `/api/chat/{conversation_id}/message`
- **Method**: `POST`
- **Path Parameters**:
  - `conversation_id`: A unique string for the session (e.g., UUID or local timestamp).
- **Request Body**:
  ```json
  {
    "message": "I'm looking for a luxury villa in Bali."
  }
  ```
- **Response**:
  ```json
  {
    "response": "I've found some great options for you...",
    "requires_human": false
  }
  ```
  - `requires_human`: If `true`, the assistant has escalated the query (e.g., for complex booking issues).

### 2. Get Chat History
Retrieves all previous messages for a specific conversation.

- **URL**: `/api/chat/{conversation_id}/history`
- **Method**: `GET`
- **Path Parameters**:
  - `conversation_id`: The ID of the conversation to retrieve.
- **Response**:
  ```json
  {
    "conversation_id": "session_123",
    "messages": [
      {
        "role": "user",
        "content": "Hi"
      },
      {
        "role": "assistant",
        "content": "Hello! How can I help you today?"
      }
    ]
  }
  ```

---

## Example Usage (JavaScript/Fetch)

### Sending a message
```javascript
async function sendMessage(conversationId, message) {
  const response = await fetch(`http://localhost:8000/api/chat/${conversationId}/message`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error('API Error');
  }

  return await response.json();
}
```

### Fetching history
```javascript
async function getHistory(conversationId) {
  const response = await fetch(`http://localhost:8000/api/chat/${conversationId}/history`);
  
  if (!response.ok) {
    throw new Error('API Error');
  }

  return await response.json();
}
```

## Integration Tips
1. **Conversation ID**: Generate a unique ID (like a UUID) on the frontend when the user starts a new chat and store it in `sessionStorage` or application state.
2. **Loading States**: Since the AI agent might take a few seconds to process (invoking LLMs and tools), ensure you show a typing indicator or loading state.
3. **Escalation Notification**: If `requires_human` is `true`, show a message to the user indicating that a human agent will be notified.
