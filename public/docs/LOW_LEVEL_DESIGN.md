# JAYKISH CORECODE — Low-Level Design

## 1. Scope and design decisions

- The public portfolio has one presentation: **Animated Portfolio**.
- React owns presentation, client-side URL-to-section mapping, and transient UI state.
- Spring Boot is the sole source of portfolio content.
- The AI chat currently depends on a local adapter (`aiAssistantService`) and makes no network request. A future FastAPI adapter can be introduced without changing chat components.
- No public portfolio component imports local portfolio JSON or sample portfolio records.
- The demo CMS was removed because it used local sample data and session-storage-only authentication; it was not a secure or persistent admin implementation.

## 2. Runtime component architecture

```mermaid
flowchart TD
  Browser --> Router[React Router]
  Router --> PublicLayout
  PublicLayout --> Provider[PortfolioProvider]
  Provider --> Domain[portfolioService]
  Domain --> Repository[apiRepository]
  Repository --> Client[api.js shared HTTP client]
  Client --> Spring[Spring Boot :1905]
  Chat --> AI[Local AI Coming-Soon Adapter]
  Provider --> Portfolio[Animated Portfolio React sections]
  Portfolio --> Chat[ChatWidget]
  Chat --> Client
```

## 3. Source responsibility map

| Layer                      | Location                                     | Responsibility                                                                             |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Application                | `src/app`                                    | Router composition and route registration                                                  |
| Configuration              | `src/config`                                 | Service base URL and client-side section/navigation map                                   |
| Presentation               | `src/designs/animated-portfolio`             | Animated Portfolio layout, sections, interactions, and animations                          |
| Shared UI                  | `src/components`                             | Header-independent UI, project modal, contact form, resume action, common state components |
| State orchestration        | `src/context`                                | Theme state and portfolio resource lifecycle                                               |
| Domain/application service | `src/services/portfolioService.js`           | Convert backend DTOs into stable UI view models                                            |
| Repository                 | `src/services/repositories/apiRepository.js` | Own Spring Boot endpoint paths and HTTP operation selection                                |
| Infrastructure             | `src/services/api.js`                        | Fetch, JSON/blob handling, and transport errors                      |
| Styling                    | `src/styles` and design-local styles         | Global tokens and Animated Portfolio presentation                                          |

## 4. Portfolio read flow

1. `PublicLayout` mounts `PortfolioProvider` once for the active public route.
2. The provider starts profile, skills, Learning Journey summary, experience, first projects page, and resume metadata requests.
3. `portfolioService` delegates to `apiRepository` and normalizes the returned DTOs.
4. `apiRepository` calls the existing `api.js` client; it does not create a second HTTP client.
5. Animated Portfolio sections consume typed-by-contract resource objects from `usePortfolioData()`.
6. Each resource exposes `{ data, loading, error }`; sections render loading, error, or empty states without substituting local mock content.

## 4.1 Request sequence

```mermaid
sequenceDiagram
  participant UI as Animated Portfolio section
  participant State as PortfolioProvider
  participant Service as portfolioService
  participant Repo as apiRepository
  participant HTTP as api.js
  participant BE as Spring Boot
  UI->>State: usePortfolioData()
  State->>Service: getProfile/getSkills/getLearningJourney/getExperiences/getProjects/getResume
  Service->>Repo: endpoint operation
  Repo->>HTTP: api.get(path)
  HTTP->>BE: HTTP request
  BE-->>HTTP: JSON response or HTTP error
  HTTP-->>Repo: payload / ApiError
  Repo-->>Service: backend DTO
  Service-->>State: normalized view model
  State-->>UI: { data, loading, error }
```

## 4.2 Resource state contract

Each read resource exposed by `usePortfolioData()` follows this shape:

```js
{
  data: null, // or an empty collection / paginated result before data arrives
  loading: true,
  error: '',
}
```

The provider updates resources independently. A failure in one endpoint does not replace successful data from another endpoint. The UI must render the resource state and must not silently substitute bundled content.

## 5. API contract ownership

All portfolio endpoint paths are centralized in `src/services/repositories/apiRepository.js`:

| Operation                | Method and path                                       |
| ------------------------ | ----------------------------------------------------- |
| Profile                  | `GET /api/portfolio/profile`                          |
| Skills                   | `GET /api/portfolio/skills`                           |
| Learning Journey summary | `GET /api/portfolio/learning-journey`                 |
| Learning category detail | `GET /api/portfolio/learning-journey/{id}`            |
| Experience list           | `GET /api/portfolio/experience`                       |
| Experience detail         | `GET /api/portfolio/experience/{id}`                  |
| Project page             | `GET /api/portfolio/projects?page={page}&size={size}` |
| Project detail           | `GET /api/portfolio/projects/{id}`                    |
| Resume metadata          | `GET /api/portfolio/resume`                           |
| Resume file              | `GET /api/portfolio/resume/download`                  |
| Contact                  | `POST /api/portfolio/contact`                         |

Changing the backend from mock provider to Neon PostgreSQL must not require changes in the browser contract or Animated Portfolio components.

## 6. UI state and interaction rules

- Read resources are loaded by `PortfolioProvider` and exposed through `usePortfolioData`.
- Project pagination appends server pages and prevents overlapping page loads.
- Experience and project details are fetched when their respective detail modals open.
- Learning category detail is fetched when a visitor selects a category and cached in the section for the current page session.
- Contact form submission calls the contact endpoint and reports server errors to the user.
- Resume download uses a binary response and a server-provided filename when available.
- Theme preference is presentation state only; it does not affect API selection or portfolio content.
- The navigation list and route-to-section mapping are static frontend configuration because the backend contract does not include navigation metadata. They contain no portfolio biography, skill, experience, or project content.

## 7. Failure handling

- Network and non-2xx errors are converted to `ApiError` by `api.js`.
- Each portfolio resource records its own error, so a failed skills request does not hide a successfully loaded profile.
- Empty API collections render empty states; they are not backfilled from bundled JSON.
- Resume download failures are surfaced by the existing resume action component.
- The AI chat does not make network requests until its backend is integrated. The temporary adapter returns a clear coming-soon response.

## 8. Security and deployment notes

- The removed demo admin was not production authentication. Do not add write/admin screens until backend authentication, authorization, validation, and persistence endpoints are implemented.
- Configure allowed frontend origins in Spring Boot CORS for local and deployed environments.
- Set `VITE_API_BASE_URL` per deployment environment; do not commit secrets in Vite variables.
- Use HTTPS for deployed services.
- Validate request payloads on the backend; client validation is usability support, not a security boundary.
- Configure rate limiting and spam protection for the public contact endpoint.

## 9. Learning Journey response contract

`GET /api/portfolio/learning-journey` returns an object with `education` and `categories`. Each category summary includes `id`, `slug`, `title`, `subtitle`, `summary`, `icon`, `displayOrder`, and `learningStatus`.

`GET /api/portfolio/learning-journey/{id}` returns the selected category with `id`, `slug`, `title`, `subtitle`, `description`, `techStack`, and `sections`. Each section contains `type`, `title`, `description`, `displayOrder`, and `content`. The UI consumes these DTOs directly and does not bundle fallback learning content.

The currently shared backend ZIP did not include these endpoints when reviewed. Ensure the running Spring Boot service exposes both routes before expecting the Learning Journey section to populate.
