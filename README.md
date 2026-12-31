# CivicBridge — Social Development Events Platform

**Live Site URL:** https://civicbridge-client.vercel.app

CivicBridge is a community-driven social service event platform where local organizers and volunteers can create, discover, join, and manage upcoming neighborhood initiatives.

## Key Features

- **Community Event Discovery & Live Filtering:** Browse active upcoming social development drives with server-side search, category filtering (`Cleanup`, `Plantation`, `Donation`, `Education`, `Healthcare`, `Food Drive`), and date sorting—persisted in URL query parameters across page reloads and automatically excluding past events.
- **Secure BetterAuth + JWT Authentication:** Email/password and Google OAuth authentication backed by MongoDB Adapter, paired with short-lived signed JWT tokens to protect Express backend endpoints and preserve private route sessions across page reloads.
- **Event Creation & Ownership Controls:** Authenticated users can publish new future-dated events with Zod validation, preview thumbnails live, and update or delete only their own created events from the Manage Events dashboard.
- **Volunteer Participation & Chronological Tracking:** Public event detail pages display organizer metadata, live participant counts, `.ics` calendar downloads, and one-click Join/Leave functionality synced to the Joined Events dashboard sorted by date.
- **Responsive UI, Loading Skeletons & Error Handling:** Consistent typography and card layouts across mobile/tablet/desktop screens, a basic light/dark theme toggle, toast notifications, custom confirmation modals, skeleton loaders, a custom 404 page, and an error boundary.
- **Profile Management:** Logged-in users can view and update their display name and profile picture URL directly from their profile dashboard.

## API Query Parameters (`GET /api/events`)

- `search` — Case-insensitive keyword search matched against event `title`, `location`, and `description` on MongoDB.
- `type` — Filter by event category (`Cleanup`, `Plantation`, `Donation`, `Education`, `Healthcare`, `Food Drive`).
- `sort` — Date sorting (`soonest` for ascending `eventDate`, `latest` for descending `eventDate`).

Filters are synced to the browser URL on `/upcoming-events` so reloading keeps the exact filtered view.

## Authentication & JWT Middleware Flow

1. Users authenticate via BetterAuth (`/api/auth/[...all]`) stored in MongoDB.
2. Before calling any protected Express API, the client requests a short-lived HS256 JWT from `GET /api/auth/jwt` (verified against the active BetterAuth session).
3. The token is attached as `Authorization: Bearer <token>`.
4. The Express `verifyJwt` middleware validates the token signature and expiration (`401 Unauthorized` on missing/invalid/expired tokens), extracts `req.user`, and routes enforce owner checks (`403 Forbidden` when editing/deleting another user's event).
