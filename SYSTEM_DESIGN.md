### System Design Document — URL Shortener (Client-Side)

#### 1) Overview
This is a frontend-only URL shortener built with React. It persists data in the browser using `localStorage`, supports custom short codes, link expiry, and basic click analytics. Routing is handled client-side; redirects are performed by reading the short code from the path and navigating to the stored long URL.

#### 2) Goals and Non‑Goals
- **Goals**: Simple UX to create short links, set expiry, view click counts; no network dependency; works entirely offline after load.
- **Non‑Goals**: Multi-user persistence, global reachability of short links, server-side analytics, authentication, or robust security controls.

#### 3) High‑Level Architecture
- **UI**: React components (`URLShortener`, `Sta`, `RedirectPage`) rendered via React Router in `App`.
- **Routing**: `/` (create), `/stats` (list & analytics), `/:code` (redirect).
- **Storage**: `localStorage` keys: `urls` (array of URL records) and `logs` (event log).
- **Utilities**: `src/utils/data.js` (CRUD and expiry filtering), `src/utils/logger.js` (append-only event logging).

#### 4) Data Model
- **URL Record** (stored in `urls`):
  - `code`: string (short code, unique in local store)
  - `longUrl`: string (original URL)
  - `created`: number (epoch ms)
  - `expiry`: number (epoch ms)
  - `clicks`: array of `{ timestamp: number }`
- **Event Log** (stored in `logs`):
  - `{ type: string, details: any, timestamp: ISO string }`

#### 5) Key Flows
- **Create Short URL**: Validate scheme → generate or accept custom `code` (6-char base36) → ensure uniqueness → compute expiry (default 30 min) → persist → show full short URL.
- **Redirect**: On `/:code`, look up record (auto-prunes expired) → if found, record click → `window.location.href = longUrl`; else alert and return to `/`.
- **Stats**: Load all non-expired `urls` → render table with short link, original URL, created/expiry, and click count.

#### 6) Technology Choices & Justification
- **React + React Router**: Simple component model and SPA routing for client-only prototype.
- **localStorage**: Lightweight persistence with no backend; adequate for a single-user demo.
- **Plain JS utilities**: Keeps logic isolated and testable without external dependencies.

#### 7) Expiry & Cleanup Strategy
- Expired records are filtered out on reads (`getAllURLs`) and the filtered set is written back, acting as lazy garbage collection.

#### 8) Analytics & Logging
- Clicks stored per URL in `clicks[]` with timestamps for basic counts.
- `logEvent()` captures creation, click, and invalid/expired attempts in an append-only `logs` array for simple troubleshooting.

#### 9) Error Handling & Validation
- Basic URL scheme validation (must start with `http://` or `https://`).
- Handles duplicate custom codes with a user-facing error.
- Invalid/expired codes trigger an alert and navigate back to `/`.

#### 10) Assumptions
- Single-user, single-browser context is acceptable.
- Short codes only need to be unique within the current browser's storage.
- Analytics precision beyond simple counts is not required.

#### 11) Security & Privacy Considerations
- No PII stored; data lives entirely in the user's browser.
- No authentication; anyone with device access can view/modify `localStorage`.
- No XSS sanitization of `longUrl` beyond scheme check; acceptable for demo, but in production we would add stricter validation and server-side checks.

#### 12) Limitations
- Links are not shareable across devices; clearing storage removes data.
- No custom domain support, rate limiting, or abuse protection.
- `window.location.href` redirects mean no intermediate interstitial or malware scanning.

#### 13) Path to Production (Future Evolution)
- **Backend**: Add an API service (e.g., Node/Express, FastAPI, or Go) with persistent storage (PostgreSQL, DynamoDB) for URLs and click events.
- **ID Generation**: Replace random `code` with collision-resistant generator (e.g., base62 with KGS or database-checked unique constraint).
- **TTL & Cleanup**: Use DB TTL/indexes or scheduled jobs to purge expired links.
- **Analytics**: Stream clicks to an event pipeline (e.g., Kafka → OLAP db like ClickHouse/BigQuery) for aggregation.
- **Routing**: Edge redirects via CDN/workers (e.g., Cloudflare Workers) for low latency.
- **Security**: Input validation, abuse detection, per-IP rate limiting, optional auth, link disable flags, safe-browsing checks.
- **Observability**: Centralized logging, metrics, tracing.

#### 14) Testing Strategy (Lightweight)
- Unit tests for `data.js` functions (expiry, dedupe, click recording).
- Component tests for creation flow and redirect behavior via React Testing Library.

This design keeps the assignment simple, readable, and maintainable while outlining a clear upgrade path to a production‑grade system.


