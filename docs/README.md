# Kishore Restaurant Production Readiness Documentation

This folder documents everything that is currently implemented and identifies what must be completed before the application is production-ready.

## Current verdict

**Not production-ready.** The application is suitable for a local demonstration only because it uses in-memory data, client-side owner authentication, hardcoded service URLs, and has no production security or operations configuration.

## Document index

- [Feature Inventory](./FEATURE_INVENTORY.md)
- [Architecture](./ARCHITECTURE.md)
- [API Reference](./API_REFERENCE.md)
- [Production Readiness Review](./PRODUCTION_READINESS.md)
- [Gap Backlog](./GAP_BACKLOG.md)
- [Production Deployment Checklist](./DEPLOYMENT_CHECKLIST.md)
- [Operations Runbook](./RUNBOOK.md)

## Systems in scope

| Component | Location | Runtime |
|---|---|---|
| Customer React UI | `client/` | React 18, CRA 5 |
| REST API | `server/` | Node.js, Express 4 |
| Temporary data store | `server/index.js` | JavaScript arrays |
| Prepared data schemas | `server/models/` | Mongoose schemas, currently unused |

## Production gates

1. Replace in-memory storage with a persistent database.
2. Replace owner password check with server-side authentication and authorization.
3. Remove hardcoded local URLs and add environment configuration.
4. Validate and sanitize all API input.
5. Restrict CORS and configure HTTPS.
6. Add automated tests and CI/CD.
7. Add backups, logging, monitoring, health checks, and restore procedures.
8. Secure customer and delivery data.
9. Review external image dependencies and missing asset URLs.
10. Perform end-to-end and security validation.
