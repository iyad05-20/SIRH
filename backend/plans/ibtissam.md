# Plan Ibtissam — Communication & Requests Between Structures (Beginner Guide)

**Goal:** Connect the React frontend (`SIRH-UCA-V1.0`), the Laravel **SuperRH** foundation backend (`SIRH-UCA-Backend`), internal modules (`rh`, `admin`, future apps), and external apps (`Promotion-UCA`, `MCH → PES`, future URL-based apps) cleanly and securely.

> **Core Idea:** Master **one** request flow first (**Auth**). Once you know how Frontend ↔ Laravel communicate for Auth, almost every other internal feature repeats that exact same pattern. Only **external SSO handoff** and **app-to-app APIs** work slightly differently—and this guide shows you exactly how.

---

## Step 0 — The Big Picture (How Requests Travel)

```text
[React Frontend :3000]
   │  (1) Normal JSON API calls (/api/v1/...) + Session Cookie (or Bearer)
   ▼
[Laravel SuperRH Backend :8000]
   ├── Internal Apps (/api/v1/admin/*, /api/v1/rh/*, /api/v1/apps/{appKey}/*)
   │     -> Same backend, same session, checked by `app.access:{appKey}`
   │
   └── External Apps (https://promotion.uca.ma, https://cand-mch2pes.uca.ma, ...)
         -> (2) SSO Handoff: Frontend asks Backend for a 1-time `code` -> opens External URL
         -> (3) External Backend exchanges `code` server-to-server with SuperRH
         -> (4) App-to-App Data API (/api/v1/interop/*) using Service Credentials
```

---

## Part 1 — Stepping-Stone Example: Frontend ↔ Backend for **Auth**

Start here! If Auth works end-to-end, your CORS, Sanctum cookies, headers, and error handling are solved for the entire project.

### 1.1 Golden Rules for Frontend ↔ Laravel Requests
1. **CORS (`config/cors.php`)**:
   - Laravel runs on `http://localhost:8000`, React runs on `http://localhost:3000`.
   - Set `allowed_origins` to `[env('FRONTEND_URL', 'http://localhost:3000')]` and `supports_credentials => true`.
   - Never use `*` when sending cookies.
2. **Cookies (`HttpOnly`) vs URLs**:
   - Use **Laravel Sanctum Stateful SPA Authentication** (HttpOnly cookies). Never store auth tokens in `localStorage`, and **never** put tokens in URL query parameters.
3. **Standard Headers on Every `fetch()`**:
   - `Accept: application/json` (forces Laravel to return JSON errors instead of HTML redirects)
   - `Content-Type: application/json` (for `POST`/`PUT`/`PATCH`)
   - `credentials: 'include'` (tells the browser to send the session/CSRF cookie)

### 1.2 The 4 Auth Requests You Need First

| # | Action | Method & URL | Request Body | Success Response (`200`) |
|---|---|---|---|---|
| 1 | Get CSRF cookie (once before login) | `GET /sanctum/csrf-cookie` | *(none)* | `204 No Content` (sets `XSRF-TOKEN` cookie) |
| 2 | Sign in with Google | `POST /api/v1/auth/google` | `{ "id_token": "<google-jwt>" }` | `{ "user": {...}, "apps": [...], "permissions": {...} }` |
| 3 | Check current session on page refresh | `GET /api/v1/auth/me` | *(none)* | Same `AuthSessionDTO` JSON as login |
| 4 | Sign out | `POST /api/v1/auth/logout` | *(none)* | `{ "message": "Logged out" }` |

### 1.3 Normalized Error Responses (Frontend Expects These)
Every endpoint returns the same error envelope so React handles errors in **one** place:
- **`401 Unauthorized`**: Session missing or expired → React resets to Login screen.
- **`403 Forbidden`**: Logged in, but account inactive, non-`@uca.ac.ma` domain, or missing app permission → React shows "Accès refusé".
- **`422 Unprocessable Entity`**: Validation failed (missing field, bad format) → React displays field errors.

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Accès non autorisé à cette application."
  }
}
```

### 1.4 Reusable Frontend Helper (`apiClient`)
Instead of repeating `fetch(...)` everywhere in React, create **one** wrapper function:
- Prepends `VITE_API_BASE_URL` (e.g. `http://localhost:8000/api/v1`)
- Sets `credentials: 'include'` and `Accept: 'application/json'`
- Reads `XSRF-TOKEN` cookie for `POST`/`PUT`/`DELETE`
- Automatically catches `401` (redirect to login) and parses `{ error }` JSON.

---

## Part 2 — Reusing the Pattern for All Other Frontend ↔ Backend Requests

Once Part 1 works, **do not reinvent anything**! Every internal module uses the exact same `apiClient` pattern:

| Feature | Method & Endpoint (follows Auth pattern) | Notes |
|---|---|---|
| Portal launcher | `GET /api/v1/portal` | Returns `apps` allowed for the logged-in user + portal `config`. |
| Catalog (Admin) | `GET/POST/PUT /api/v1/admin/applications` | Add/toggle internal or external apps dynamically. |
| Users & Groups (Admin) | `GET/POST/PUT /api/v1/admin/users`, `.../groups` | Same `apiClient` + `401`/`403`/`422` handling. |
| Future Internal App (`rh` or `promo`) | `GET/POST /api/v1/apps/{appKey}/...` | Same cookies, same headers, backend checks `app.access:{appKey}`. |

---

## Part 3 — Requests Between Backend and Other Apps (Internal vs External)

Here is how to improvise requests when **other apps** enter the picture. This differs from Part 1 depending on whether the app is **internal** or **external**.

### Case A — Internal Apps (e.g., `rh`, `admin`, or a future internal module)
An internal app lives **inside** the same React SPA + Laravel Backend.
- **Auth**: Zero extra login! Because the user already has a Sanctum cookie from Part 1, every request to `/api/v1/rh/...` or `/api/v1/apps/{appKey}/...` is already authenticated.
- **How to add a new internal app later**:
  1. Insert a row in `applications` with `kind = 'internal'`, `key = 'new_app'`.
  2. Add routes in `routes/api.php` under `Route::prefix('apps/new_app')->middleware(['auth:sanctum', 'active.user', 'app.access:new_app,read'])`.
  3. The Portal (`GET /api/v1/portal`) automatically shows it to authorized users.

### Case B — External Apps with URL Provided (e.g., `MCH → PES`, `Promotion-UCA`, future URL apps)
External apps live on **another domain/server** (e.g. `https://cand-mch2pes.uca.ma`). Because browser cookies from `sirh.uca.ma` cannot simply be read by another independent app—and **we must NEVER put a JWT/session token inside a URL**—use a **One-Time Handoff Code** (like OAuth2 Authorization Code):

```text
1. User clicks "MCH -> PES" in Portal
   React  ──POST /api/v1/sso/handoff/pes──▶  SuperRH Backend
                                               │ checks user has access to `pes`
                                               │ creates random 1-time `code` (TTL 60s)
   React  ◀── { "launchUrl": "https://cand-mch2pes.uca.ma/sso/callback?code=xyz" }

2. Browser opens `launchUrl` in new tab
   External App Backend receives `?code=xyz` (NOT a token! useless without app secret)

3. External App Backend verifies user server-to-server:
   External Backend ──POST /api/v1/sso/exchange──▶ SuperRH Backend
     Headers: X-App-Client-Id, X-App-Client-Secret
     Body:    { "code": "xyz" }
   SuperRH Backend deletes `code` (single-use) and returns:
     { "issuer": "...", "subject": "...", "email": "...", "name": "...", "accessLevel": "write" }

4. External App starts its own local session for that user -> user is logged in once!
```

> **What if a legacy external app cannot implement `/sso/exchange` yet?**
> Store `sso_mode = 'oidc_hint'` in `applications`. The portal opens the external URL directly (optionally passing non-secret `login_hint=user@uca.ac.ma` if the external app uses the same Google OIDC tenant), so Google recognizes the active browser session without exposing any secrets.

### Case C — Backend-to-Backend Data Requests (Interop v1.0)
When an external app (like `Promotion-UCA`) needs RH data (or wants to send back promotion results), **neither frontend talks to the other app's database**. Requests go **server-to-server**:
- **Auth**: Dedicated service token or mTLS/API client header (`Authorization: Bearer <service-token>`), audited in `audit_logs`.
- **Endpoints** (defined in `routes/api.php` -> `InteropController`):
  1. `GET /api/v1/interop/establishments` → Dynamic list of active establishments.
  2. `GET /api/v1/interop/teachers?establishmentId=...&cursor=...` → Paginated teachers in scope.
  3. `GET /api/v1/interop/teachers/{id}/promotion-snapshot?referenceDate=YYYY-MM-DD` → Minimal frozen snapshot (no CIN/SOM/medical data).
  4. `GET /api/v1/interop/statutory-grids/{versionId}` → Official grid indices.
  5. `POST /api/v1/interop/promotion-results` → Sends a `PromotionProposal` with a unique `transmissionId` (idempotency key so retries never create duplicates).
  6. `GET /api/v1/interop/promotion-results/{id}` → Returns status (`RECEIVED`, `UNDER_REVIEW`, `REJECTED`, `APPLIED`).

---

## Checklist for Ibtissam (Order of Work)
1. Configure `config/cors.php`, `.env`, and Sanctum stateful domains (`localhost:3000`).
2. Test `GET /sanctum/csrf-cookie` + `POST /api/v1/auth/google` + `GET /api/v1/auth/me` + `POST /api/v1/auth/logout` with Postman/Thunder Client and React `apiClient`.
3. Connect `Portal` (`GET /api/v1/portal`) and `Admin Catalog` (`GET/POST/PUT /api/v1/admin/applications`) using the exact same `apiClient`.
4. Test `POST /api/v1/sso/handoff/{appKey}` + `POST /api/v1/sso/exchange` for an external test URL.
5. Verify negative cases (`401` logged out, `403` wrong role/inactive app, `422` bad input).
