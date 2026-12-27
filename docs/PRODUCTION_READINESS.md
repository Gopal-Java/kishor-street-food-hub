# Production Readiness Review

Assessment date: 2026-12-27

## Executive summary

The application demonstrates a complete local prototype: users can view a menu, place orders, request bookings, and owners can inspect and update records through a password-gated dashboard. It is **not ready for production** because core state is volatile, administration is not secure, APIs are open, and deployment/operations controls are absent.

## Readiness scorecard

| Area | Status | Blocking | Notes |
|---|---|---|---|
| Customer UI | Partial | No | Core screens exist but external media and hardcoded endpoints are deployment risks. |
| Order workflow | Partial | Yes | No payments, validation, inventory, notifications, or persistence. |
| Booking workflow | Partial | Yes | No availability checks or capacity control. |
| Owner dashboard | Prototype | Yes | Password is visible in source and API management endpoints are unauthorized. |
| Authentication | Missing | Yes | Placeholder login and client-side owner password. |
| Database | Missing | Yes | In-memory arrays only. |
| API validation | Missing | Yes | Request fields are not validated or type-checked server-side. |
| Security headers | Missing | Yes | No helmet, CSP, CORS allowlist, or secure cookie configuration. |
| Testing | Missing | Yes | No test scripts or test suite found. |
| CI/CD | Missing | Yes | No deployment workflow or build pipeline found. |
| Observability | Missing | Yes | Console logs only. |
| Backup/restore | Missing | Yes | No persistent store or recovery process. |
| Deployment config | Missing | Yes | No container or hosting configuration. |
| Privacy/compliance | Missing | Yes | Customer PII is collected without retention or deletion controls. |

## Critical blockers

### 1. Volatile data

Orders and bookings disappear whenever the server restarts or is replaced. This makes the application unsuitable for real customers or operational records.

### 2. Unauthorized administrative actions

Anyone who can reach `PATCH /api/orders/:id` or `PATCH /api/bookings/:id` can modify records. Reading the dashboard password from the source does not secure it.

### 3. Client-side secrets and identity

`OWNER_PASSWORD` is compiled into the React JavaScript bundle. The `/login` route is a placeholder and provides no real account system.

### 4. Hardcoded production URLs

Four frontend pages call `http://localhost:5000` directly. HTTPS, hosted domains, reverse proxies, and separate environments will require configuration changes.

### 5. Permissive CORS and no security middleware

`app.use(cors())` allows cross-origin requests unless additional environment controls are introduced.

### 6. Input safety

Server routes accept arbitrary request bodies. Missing fields, invalid quantities, invalid dates, malformed phone numbers, oversized text, and unknown fields can be stored.

### 7. No formal tests

No unit, integration, browser, security, or API test scripts are configured. The React package only exposes `start` and `build` scripts.

### 8. No production operations

There is no health check, metrics, centralized logging, alerting, backup, restore procedure, or graceful shutdown.

## High-risk items

- A public API can read all customer phone numbers and delivery addresses.
- The owner dashboard password is publicly recoverable by inspecting source or browser bundles.
- External Unsplash URLs depend on third-party availability and can fail offline or be removed.
- Browser input validation is not a server security control.
- Datewise summaries assume that amounts are entered manually and do not represent a payment system.
- No concurrency control prevents lost updates or duplicate submissions.
- No confirmation occurs after browser submission failures beyond an alert.

## Medium-risk items

- README claims MongoDB but runtime never uses MongoDB.
- Mongoose models do not include `items` or `amount`, which makes them inconsistent with the current API/UI.
- The `/login` page is routed but not integrated with the backend.
- `/admin/orders` receives `orders={[]}` and does not fetch live data.
- Phone validation is exactly 10 digits in the order UI and may be unrealistic for different regions or future requirements.
- Menu data is duplicated for English and Bengali.
- Several Bengali user messages contain encoding inconsistencies or malformed text.
- No pagination means operational response size can grow indefinitely.
