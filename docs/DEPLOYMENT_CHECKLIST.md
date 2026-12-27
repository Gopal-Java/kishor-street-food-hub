# Production Deployment Checklist

## Pre-deployment gates

### Security

- [ ] Replace hardcoded owner password.
- [ ] Implement secure login and server-side authorization.
- [ ] Configure HTTPS and trusted proxy settings.
- [ ] Restrict CORS to frontend origins.
- [ ] Validate every request field.
- [ ] Limit request and file sizes.
- [ ] Add rate limiting to public and admin routes.
- [ ] Add security headers and CSP.
- [ ] Ensure secrets are excluded from source control and browser bundles.
- [ ] Complete dependency and vulnerability scans.
- [ ] Complete PII, authentication, and authorization threat review.

### Data

- [ ] Create a managed database.
- [ ] Align Mongoose schemas with the actual order/booking models.
- [ ] Run migrations with rollbacks.
- [ ] Add database constraints and indexes.
- [ ] Configure encryption at rest and TLS in transit.
- [ ] Configure automated backups and point-in-time recovery if available.
- [ ] Restore a test backup successfully.
- [ ] Define PII retention and deletion behavior.

### Build and delivery

- [ ] Add an environment variable for the API base URL.
- [ ] Build the React application in production mode.
- [ ] Serve frontend routes through an SPA fallback.
- [ ] Configure a reverse proxy or platform routing rules.
- [ ] Pin Node.js and npm versions.
- [ ] Run `npm ci` with lockfiles in CI.
- [ ] Add build, test, security, and deployment stages.
- [ ] Configure staging and production environment separation.
- [ ] Add deployment smoke tests.
- [ ] Add rollback instructions and tested rollback capability.

### Testing

- [ ] Unit test request validation and status transitions.
- [ ] Integration test order and booking persistence.
- [ ] Integration test authentication and authorization.
- [ ] Browser test landing, menu, booking, ordering, and owner flows.
- [ ] Test invalid and oversized input.
- [ ] Test restart recovery and database loss.
- [ ] Test concurrent submissions and duplicate submissions.
- [ ] Test mobile and desktop layouts.
- [ ] Test Bengali and English flows.

### Operations

- [ ] Add health and readiness endpoints.
- [ ] Configure structured application and access logs.
- [ ] Configure uptime, error, latency, and resource alerts.
- [ ] Configure log retention and access control.
- [ ] Configure database monitoring and backup alerts.
- [ ] Document owners and escalation contacts.
- [ ] Add incident and rollback procedures.
- [ ] Validate graceful startup and shutdown.

## Suggested environment variables

| Variable | Example purpose |
|---|---|
| `NODE_ENV` | Environment mode |
| `PORT` | Express listening port |
| `DATABASE_URL` | Persistent database connection |
| `CLIENT_ORIGINS` | Approved CORS origins |
| `JWT_SECRET` or session secret | Secure authenticated sessions |
| `OWNER_SESSION_TTL` | Owner session lifetime |
| `LOG_LEVEL` | Application logging level |

## Suggested launch sequence

1. Deploy database and run migrations.
2. Deploy API to staging and verify health checks.
3. Seed or configure authorized owner credentials through a secure process.
4. Deploy frontend with the staging API URL.
5. Run automated browser/API tests.
6. Deploy API and frontend to production.
7. Run production smoke tests.
8. Monitor logs, metrics, and error rates.
9. Verify one backup and document the restore result.
