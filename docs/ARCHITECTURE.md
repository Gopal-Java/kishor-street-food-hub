# Architecture

## Runtime overview

```mermaid
flowchart LR
    Browser[Customer or Owner Browser]
    React[React Client on port 3000/3001]
    API[Express API on port 5000]
    Memory[(In-memory arrays)]
    Unsplash[Unsplash images]

    Browser --> React
    React -->|HTTP JSON| API
    API --> Memory
    React --> Unsplash
```

## Frontend

- React 18 single-page application.
- React Router 6 for `/`, `/login`, `/book`, `/order`, `/admin/orders`, `/owner`, and `/menu`.
- Language selection is stored only in React state.
- API calls use direct `http://localhost:5000` URLs.
- Client state holds submitted orders and bookings only after API responses.

## Backend

- Express 4 HTTP server.
- JSON request parsing.
- Permissive CORS middleware.
- Two in-memory arrays: `orders` and `bookings`.
- Data resets when the server restarts.
- No database connection is initialized even though Mongoose dependencies and model files exist.

## Data model summaries

### Order

Fields observed in the running API:

- `id`, `items`, `customerName`, `phone`, `email`
- `postcode`, `village`, `landmark`, `status`, `amount`, `createdAt`

Legacy fields `food` and `quantity` are still compatible with the dashboard but are not created by the current order form.

### Booking

- `id`, `name`, `date`, `time`, `status`, `amount`, `createdAt`

### Prepared Mongoose models

- `server/models/Order.js`
- `server/models/Booking.js`

These schemas are not imported or used by `server/index.js`.

## Deployment topology target

```mermaid
flowchart LR
    User[User]
    CDN[Static CDN / Frontend Host]
    LB[Reverse Proxy / TLS]
    API[Express Instances]
    DB[(Managed Database)]
    Logs[Log and Metrics Platform]

    User --> CDN
    CDN --> LB
    LB --> API
    API --> DB
    API --> Logs
```

## Architectural risks

1. No shared persistent state.
2. No horizontal scaling support.
3. No server-side trust boundary.
4. Hardcoded network addresses prevent portable deployments.
5. Customer personal data is held without retention controls.
6. No cache, queue, payment provider, notification provider, or delivery integration.
