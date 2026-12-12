<?php
/*
 * ============================================================================
 * bootstrap/app.php — Laravel Application & Middleware Registration Guide
 * ============================================================================
 * Purpose:
 *   Central place in Laravel 11/12 to wire API routing, middleware aliases,
 *   Sanctum SPA authentication, and normalized JSON error responses.
 *
 * What to configure here later:
 *   1. Route prefix: `/api/v1` pointing to `routes/api.php`.
 *   2. Enable Sanctum stateful middleware (`statefulApi()`) so the React SPA
 *      at `FRONTEND_URL` can use secure HttpOnly cookies (recommended) or
 *      Bearer tokens without storing secrets in localStorage.
 *   3. Register middleware aliases for global SuperRH reusability:
 *      - `active.user`  -> EnsureActiveUser
 *      - `app.access`   -> EnsureAppAccess (accepts app key, e.g. `app.access:rh,write`)
 *      - `scope.access` -> EnsureScopeAccess (central vs establishment vs self)
 *      - `audit.action` -> AuditActionMiddleware
 *   4. Exception rendering:
 *      - Force JSON responses for `/api/*` requests.
 *      - Never expose SQL errors, stack traces, or internal table names in prod.
 *      - Map auth/scope failures cleanly to HTTP 401 and 403.
 */
