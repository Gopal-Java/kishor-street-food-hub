# Operations Runbook

## Local startup

Backend:

```powershell
cd server
npm install
npm start
```

Frontend:

```powershell
cd client
npm install
npm start
```

The server listens on port `5000`. The React app normally listens on `3000`, or chooses another port when `3000` is occupied.

## Current local verification

- Frontend: `http://localhost:3000` or `http://localhost:3001`
- Backend: `http://localhost:5000`
- Owner page: `/owner`
- Owner password in local prototype: `kishore2025`

**Warning:** The owner password is public prototype code and must not be reused in production.

## Local smoke test

1. Open `/` and confirm the landing content loads.
2. Open `/menu` and confirm menu items load.
3. Open `/book`, submit valid details, and check owner bookings.
4. Open `/order`, submit a valid order, and check owner orders.
5. Open `/owner`, authenticate locally, and update status/amount.
6. Restart the backend and confirm the data disappears; this is expected for the current in-memory implementation.

## Incident: backend unavailable

1. Verify the process is running on the configured port.
2. Check terminal/server logs for startup or runtime errors.
3. Confirm network access to port `5000` or the production API endpoint.
4. Confirm frontend API base configuration points to the correct host.
5. If using a restart, note that all current in-memory records are lost.

## Incident: frontend unavailable

1. Verify the frontend build/server is running.
2. Check that SPA routes use an index fallback.
3. Verify the API base URL is correct for the environment.
4. Review browser console and network errors.
5. Roll back the most recent frontend deployment if the smoke test fails.

## Incident: unexpected or unauthorized records

1. Disable public or owner access if unauthorized writes are ongoing.
2. Preserve logs and database/export evidence.
3. Review API access logs and application authentication state.
4. Revoke sessions and rotate owner credentials.
5. Restore a known-good record set only if persistence is established.

## Backup and restore

The current prototype has no persistent database and therefore no supported backup or restore process.

Before production:

- Enforce database backup schedules.
- Record the backup retention period.
- Test restoration in a non-production environment.
- Record restoration time and data-loss assumptions.

## Restart and data loss caveat

In the current implementation, `server/index.js` stores orders and bookings in process memory. Restarting, scaling to zero, crashing, or replacing the server process destroys the records. Do not treat the local service as a durable system of record.
