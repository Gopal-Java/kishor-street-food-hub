# Gap Backlog

## P0 — Release blockers

- [ ] Add a managed persistent database and migrate order/booking writes to it.
- [ ] Implement real server-side owner authentication with hashed credentials and secure sessions.
- [ ] Protect all order and booking read/write APIs with authorization.
- [ ] Add environment-based API URLs and remove all `localhost:5000` references.
- [ ] Add server-side request validation for all endpoints.
- [ ] Restrict CORS to approved frontend origins.
- [ ] Do not expose customer PII to unauthenticated callers.
- [ ] Add HTTPS/TLS at the hosting or reverse-proxy layer.
- [ ] Add automated build, API, and end-to-end tests.
- [ ] Add CI/CD checks and deployment environments.
- [ ] Add database backups and a restore test.
- [ ] Add secrets management and remove the hardcoded owner password.
- [ ] Add `/health/live` and `/health/ready` endpoints.
- [ ] Add centralized logs and basic alerting.
- [ ] Decide and document a privacy/PII retention policy.

## P1 — Operational requirements

- [ ] Add structured validation errors and an API error format.
- [ ] Add pagination, sorting, filtering, and stable record timestamps.
- [ ] Add server-side status transition rules.
- [ ] Prevent negative quantities, invalid dates, invalid times, and duplicate submissions.
- [ ] Add idempotency for order and booking creation.
- [ ] Add request size limits and rate limiting.
- [ ] Add security headers and a frontend content security policy.
- [ ] Add audit logs for owner actions.
- [ ] Add graceful shutdown and uncaught error handling.
- [ ] Add database indexes for IDs and operational queries.
- [ ] Add readiness checks for database availability.
- [ ] Add monitoring for latency, errors, restarts, and resource use.
- [ ] Add a rollback procedure and deployment smoke test.
- [ ] Replace or self-host external Unsplash media.
- [ ] Reconcile and test the Bengali UI text.
- [ ] Add accessible labels and keyboard/screen-reader checks.

## P2 — Product completeness

- [ ] Implement the `/login` customer account flow or remove the route.
- [ ] Implement or remove `/admin/orders` so it fetches real records.
- [ ] Add real authentication, roles, account recovery, logout, and session expiration.
- [ ] Add booking availability, table capacity, and conflict prevention.
- [ ] Add tax, pricing, payment, cancellation, and refund behavior.
- [ ] Add order confirmation and status notifications.
- [ ] Add staff and delivery assignment.
- [ ] Add real menu and pricing data management.
- [ ] Add inventory and sold-out states.
- [ ] Add refunds, receipts, and order history.
- [ ] Add admin account management and audit exports.
- [ ] Add localization persistence and complete translations.
- [ ] Add legal pages, privacy notice, and terms of use.
- [ ] Add cookie and analytics consent where required.

## Documentation remaining

- [ ] Environment variable reference.
- [ ] Database schema migration plan.
- [ ] Security threat model.
- [ ] Incident response procedure.
- [ ] Accessibility test report.
- [ ] Performance test report.
- [ ] Production vendor and cost estimate.
