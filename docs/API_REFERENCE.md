# API Reference

Base URL in local development: `http://localhost:5000`

## Health and root

### `GET /`

Returns a plain-text API status message.

Example response:

```text
Restaurant API running (in-memory DB)
```

No formal health readiness endpoint currently exists.

## Orders

### `POST /api/orders`

Creates an order.

Current request body:

```json
{
  "items": [
    { "food": "Biryani", "quantity": 1 }
  ],
  "customerName": "Example Customer",
  "phone": "9876543210",
  "email": "customer@example.com",
  "postcode": "713000",
  "village": "Example Village",
  "landmark": "Near Market"
}
```

Response status: `201 Created`

Created fields include `status: "Pending"`, `createdAt`, and a generated `id`.

### `GET /api/orders`

Returns all orders, newest first.

### `PATCH /api/orders/:id`

Updates `status` and/or `amount`.

Example:

```json
{
  "status": "Preparing",
  "amount": 180
}
```

Response status:

- `200 OK` for an existing order
- `404` with `{ "error": "Order not found" }` for unknown IDs

## Bookings

### `POST /api/bookings`

Creates a booking.

```json
{
  "name": "Example Customer",
  "date": "2026-12-28",
  "time": "19:30"
}
```

Response status: `201 Created`

### `GET /api/bookings`

Returns all bookings, newest first.

### `PATCH /api/bookings/:id`

Updates `status` and/or `amount`.

Response status:

- `200 OK` for an existing booking
- `404` with `{ "error": "Booking not found" }` for unknown IDs

## API security gaps

- No authentication on order, booking, or administrative endpoints.
- No authorization middleware.
- No rate limiting.
- No request schema validation.
- No CSRF protection or origin allowlist.
- No size limits beyond Express defaults.
- No audit trail.
- No idempotency keys.
- No pagination or filtering.
- No API versioning.
- No structured errors.
- No request IDs or trace headers.
