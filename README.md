# StayEase Frontend

This is the frontend application for StayEase, a short-term accommodation rental platform AI assistant.

## Features
- **AI-Powered Chat**: Interact with the StayEase AI agent to find and book properties.
- **Session Persistence**: Chat history is persisted during your session using `sessionStorage`.
- **Responsive Design**: Built with Tailwind CSS for a seamless experience across devices.
- **Human Escalation**: Visual indicators when a request is escalated to a human agent.

## Tech Stack
- **React 19**: Leveraging the latest React features.
- **Vite**: Ultra-fast build tool and development server.
- **Tailwind CSS**: Utility-first styling for a custom look and feel.
- **Lucide React**: Beautifully simple icons.

## Getting Started

### 1. Prerequisites
- Node.js (v18.19.1+)
- npm

### 2. Installation
```bash
npm install
```

### 3. Configuration
Ensure the `.env` file reflects your backend URL:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### 4. Running Locally
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

## API Integration
For detailed information on how the frontend interacts with the backend, see [docs/API_INTEGRATION.md](./docs/API_INTEGRATION.md).
