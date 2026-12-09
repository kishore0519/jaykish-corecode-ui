# JAYKISH CORECODE — Frontend

React 18 + Vite portfolio frontend. The public site has one design: **Animated Portfolio**.

## Requirements

- Node.js 20 or newer (recommended)
- Spring Boot API available at `http://localhost:1905`
- A temporary local AI chat adapter that displays an AI-coming-soon response until the AI backend is integrated

## Setup

```bash
npm ci
cp .env.example .env.local
npm run dev
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Configure `.env.local`:

```env
VITE_API_BASE_URL=http://localhost:1905
```

## Quality checks

```bash
npm run lint
npm run build
```

## Architecture

- Public portfolio content is fetched only from Spring Boot.
- `src/services/api.js` is the single shared HTTP client.
- `src/services/repositories/apiRepository.js` owns endpoint paths.
- `src/services/portfolioService.js` normalizes backend DTOs for the UI.
- `src/context/PortfolioContext.jsx` owns portfolio resource loading and shared read state.
- `src/designs/animated-portfolio` contains the single Animated Portfolio presentation.
- The Learning Journey summary is loaded with the other public resources; category details are fetched on selection and cached for the current page session.
- The AI chat currently uses `src/services/aiAssistantService.js` as a local adapter. It makes no network request; replace this adapter when the AI backend is integrated.

See [`docs/LOW_LEVEL_DESIGN.md`](docs/LOW_LEVEL_DESIGN.md) for component responsibilities, request flow, API contracts, state lifecycle, failure handling, and deployment considerations.

## Important

The demo CMS/admin screens were removed because the supplied implementation used local sample data and session-storage-only demo authentication. Reintroduce content management only after secure backend authentication and admin CRUD endpoints are available.

The Learning Journey UI expects `GET /api/portfolio/learning-journey` and `GET /api/portfolio/learning-journey/{id}`. The summary response contains `education` and `categories`; the detail response contains `techStack` and `sections`. Both endpoints return their DTOs directly (no response envelope).
