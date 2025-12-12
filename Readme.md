# AIChatbot

>A lightweight real-time AI chat demo built with a Socket.io + Node backend and a Vite + React frontend. The backend calls a GenAI model and keeps a short-term in-memory conversation history to provide context-aware replies.

---

## Project layout

- `backend/` — Express app + Socket.io server and AI integration
	- `backend/server.js` — Socket.io events, short-term memory (`chatHistory`) and AI request flow
	- `backend/src/services/ai.services.js` — wrapper that calls the GenAI client
- `frontend/` — Vite + React UI
	- `frontend/src/App.jsx` — chat UI using `socket.io-client`
	- `frontend/src/App.css` — styles for the chat UI

---

## Key ideas

- Real-time communication: frontend connects to backend via Socket.io.
- Short-term memory: the server keeps a simple in-memory `chatHistory` array that stores recent turns as objects. This gives the AI context for follow-up replies. The memory is ephemeral — it resets when the server restarts.

If you need persistent or shared memory across instances, replace the in-memory array with a datastore (Redis, a database, etc.).

---

## Socket.io events

- Client -> Server: `message`
	- Payload: string (user message)
	- Server action: push user message into `chatHistory`, call AI with the chat history, push AI response back into `chatHistory`, emit back to client.

- Server -> Client: `ai-message-response`
	- Payload: `{ response: string }` — the AI-generated reply the frontend should display.

---

## Requirements

- Node.js (v16+ recommended)
- npm
- If using Google GenAI: Google Cloud credentials (Application Default Credentials or a service account key JSON)

## Environment / Credentials

Provide Google credentials if you use the GenAI client in `backend/src/services/ai.services.js`. Example (PowerShell):

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\path\to\service-account.json"
```

or CMD:

```batch
set GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\service-account.json
```

Alternatively, run `gcloud auth application-default login`.

---

## Install & run (local)

1) Start the backend (default port `3000`):

```bash
cd backend
npm install
node server.js
```

2) Start the frontend (Vite, default port `5173`):

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` to use the chat UI.

---

## Troubleshooting

- Frontend stays on "Connecting to server":
	- Ensure the backend is running at `http://localhost:3000` and that `backend/server.js` has Socket.io CORS allowing `http://localhost:5173`.
	- Ensure `socket.io-client` is installed in the frontend.

- AI auth error "Could not load the default credentials":
	- Set `GOOGLE_APPLICATION_CREDENTIALS` or run `gcloud auth application-default login`.

- Empty/undefined AI responses:
	- Check backend logs for what `ai.services` returns. Inspect `backend/server.js` console output and verify `generateResponse` returns a string.

---

## Notes & next steps

- The short-term memory implementation is intentionally simple (in-process array). For multi-user or production use, implement per-session histories and persistence.
- Improve error handling and AI response parsing in `backend/src/services/ai.services.js`.
- Add authentication and rate limiting before exposing the service publicly.

---

## License

MIT
