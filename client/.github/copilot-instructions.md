# Copilot Instructions for AI Agents

## Project Overview
- This is a minimal event calendar app with a Node.js/Express backend (`server.js`) and a static HTML/JS frontend (`index.html`).
- The backend exposes a REST API for managing calendar events (CRUD operations).
- The frontend uses FullCalendar (via CDN) to display and interact with events, communicating with the backend via HTTP requests.

## Key Files
- `server.js`: Express server, in-memory event storage, REST endpoints (`/events`).
- `index.html`: Loads FullCalendar, fetches and manages events via the backend API.

## Data Flow
- All event data is managed in-memory on the server (no database).
- The frontend fetches, creates, and deletes events by calling the backend API endpoints.
- Event objects: `{ id, title, start, end }` (id is a UUID, start/end are ISO strings).

## Developer Workflows
- **Start server:** `node server.js` (runs on port 4000)
- **Open frontend:** Open `index.html` directly in a browser (no build step required)
- **Dependencies:** Install with `npm install express cors body-parser uuid`
- **No tests or build scripts** are present; all logic is in the two main files.

## Project Conventions
- All API endpoints are under `/events`.
- Hebrew is used for some event titles and UI text.
- No authentication or persistent storage.
- All event modifications (add, update, delete) are done via RESTful HTTP methods.
- The frontend expects the backend to return the full event object (including `id`) on creation.

## Integration Points
- FullCalendar (CDN) for UI.
- Express REST API for backend.

## Examples
- **Add event:** POST `/events` with `{ title, start, end }` JSON body.
- **Delete event:** DELETE `/events/:id`
- **Update event:** PUT `/events/:id` with partial/full event object.

## Recommendations for AI Agents
- When adding new features, keep the separation: backend (API logic) vs frontend (UI/JS logic).
- If adding persistence, document the new storage layer and update data flow.
- If introducing new dependencies, update install instructions here.

---
_Last updated: 2025-09-11_
