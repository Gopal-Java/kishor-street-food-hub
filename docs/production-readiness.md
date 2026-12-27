# Kishore Street Food Hub — Production Readiness

## Deployment status

**The application is not production-ready until the P0 and P1 items below are completed.**

The current implementation is a working local prototype:

- React frontend
- Express backend
- In-memory database for orders, bookings, menu, and sessions
- Frontend owner password check plus backend password check
- Direct WhatsApp handoff
- Hardcoded restaurant and menu data

## P0 release blockers

| Priority | Area | Work required | Acceptance criteria |
|---|---|---|---|
| P0 | Persistence | Replace in-memory arrays with PostgreSQL or MongoDB. Wire Mongoose/Prisma/SQL migrations. | Restarting the server preserves orders, bookings, and menu changes. |
| P0 | Authentication | Replace shared owner password with hashed credentials and signed sessions or JWT. | Password is never in source or frontend; unauthorized API calls return 401. |
| P0 | Authorization | Protect order, booking, and menu mutation APIs for owner roles. | No public caller can change menu or order status. |
| P0 | Configuration | Remove hardcoded API, WhatsApp, address, contact, and password defaults. | All environment-specific values are loaded from environment variables. |
| P0 | Input validation | Add schema validation and server-side sanitation. | Invalid and oversized payloads are rejected with 4xx responses. |
| P0 | Secrets | Remove credentials and cache files from Git and rotate any exposed credentials. | Repository contains no secret values; history is cleaned or secret is revoked. |
| P0 | Deployment | Create production Docker/host configuration, HTTPS, health checks, and restart policy. | Both frontend and API run under HTTPS with public health check. |

## P1 high-priority work

- Add real payment or payment confirmation; WhatsApp is currently confirmation-only.
- Connect verified SMS/WhatsApp OTP or customer account authentication.
- Add email notifications, order receipts, and owner alerts.
- Add menu images using durable object storage or CDN; do not rely on external hotlinks.
- Add database migrations and seed data.
- Add automated API and browser tests.
- Add request logging, correlation IDs, and application monitoring.
- Add an order status history and booking audit trail.
- Add rate limiting and abuse protection to public and admin routes.
- Add admin activity logging and account recovery.

## P2 improvements

- Add responsive/mobile regression tests.
- Add pagination and filtering to admin orders/bookings/menu views.
- Add inventory and sold-out quantities.
- Add estimated preparation/delivery time and live status.
- Add accessibility review and keyboard testing.
- Add Bengali/English translation coverage tests.
- Add customer order lookup after WhatsApp confirmation.
- Add scheduled reports and owner notification preferences.

## Implemented in the current Phase 1 prototype

- Home, menu, order, table booking, and owner dashboard routes.
- English/Bengali language switch with browser-session persistence.
- Menu browsing and in-memory menu state.
- Customer order form with item selection and delivery address.
- WhatsApp handoff containing complete order text.
- Table booking submission through the API.
- Owner menu CRUD, availability toggle, order status update, and booking status update.
- Responsive visual design for desktop and mobile.

## Deployment environment variables

Frontend:

```env
REACT_APP_API_URL=https://api.example.com
REACT_APP_WHATSAPP_NUMBER=919641299815
```

Backend:

```env
PORT=5000
CLIENT_ORIGINS=https://restaurant.example.com
ADMIN_PASSWORD=<strong-random-password>
DATABASE_URL=<postgresql-connection-string>
```

## API contract

See `API_REFERENCE.md` for endpoints and request/response examples.

## Recommended production architecture

- React static assets served by a CDN or static host.
- Express API behind HTTPS and a reverse proxy/load balancer.
- PostgreSQL for menu, orders, bookings, users, and audit records.
- Object storage/CDN for menu images.
- Managed secrets for passwords and database credentials.
- Centralized logs and metrics for API errors and business events.
