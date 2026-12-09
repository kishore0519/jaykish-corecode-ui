# Cleanup and architecture decisions

## Removed

- Entire Series presentation, its components, styles, profile selector, intro sequence, and local viewer-profile data.
- Design registry, design context state, design selector component, and design-switch CSS.
- Legacy route hook/service; route-to-section mapping is static presentation configuration.
- Demo admin/CMS pages, fake session authentication, and associated sample data. The supplied backend contract has no secure admin authentication or CRUD API.
- Local JSON and JS portfolio sample data previously used by demo/admin screens.
- Old global design-system stylesheet that styled the retired design selector and unused legacy Odyssey class set.

## Retained

- Existing Odyssey/animated portfolio visual design and Framer Motion behavior.
- Shared `api.js` client and its `get`, `post`, and `download` capabilities.
- Spring Boot portfolio repository and DTO normalization service.
- Portfolio provider, project pagination/details, contact submission, resume metadata/download, loading/error/empty states.
- AI chat adapter isolated behind a local coming-soon service until the AI backend is integrated.
- Theme toggle and preference.

## Notes

- No portfolio JSON fallback remains in the public runtime.
- Education remains an explicit unavailable state because no education endpoint exists in the supplied backend contract.
- Route labels and section anchors are client-side navigation configuration, not portfolio content.
