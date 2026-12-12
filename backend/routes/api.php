<?php
/*
 * ============================================================================
 * routes/api.php — Global Versioned API Routes (/api/v1)
 * ============================================================================
 * Design Principle (App-Agnostic Foundation):
 *   Routes are organized under `/api/v1` with two clear layers:
 *   1) Global SuperRH Foundation (`/auth`, `/portal`, `/admin`, `/sso`)
 *   2) Modular App Groups (`/apps/{appKey}/...` or `/rh/...`, `/interop/...`)
 *      protected dynamically by `app.access:{appKey},{level}`.
 *   Adding a new internal app later only requires adding its route group +
 *   an entry in the `applications` catalog table. No auth rewrite needed.
 *
 * Planned Route Groups:
 *
 *   [Public / Auth Entry]
 *   - POST /api/v1/auth/google           -> AuthController@loginWithGoogle (ID token or OAuth code)
 *   - GET  /api/v1/auth/google/redirect  -> AuthController@redirect (if using server OAuth flow)
 *   - GET  /api/v1/auth/google/callback  -> AuthController@callback
 *
 *   [Authenticated Core Session] (middleware: auth:sanctum, active.user)
 *   - GET  /api/v1/auth/me               -> AuthController@me (user + roles + allowed apps)
 *   - POST /api/v1/auth/logout           -> AuthController@logout
 *   - POST /api/v1/sso/handoff/{appKey}  -> AuthController@createExternalSsoHandoff (one-time code)
 *   - POST /api/v1/sso/exchange          -> AuthController@exchangeSsoCode (called server-to-server by external app)
 *   - GET  /api/v1/portal                -> PortalController@index (dynamic catalog filtered by user access)
 *   - GET  /api/v1/portal/notifications  -> PortalController@notifications
 *
 *   [SuperRH Technical Administration] (middleware: auth:sanctum, active.user, app.access:admin,write)
 *   - apiResource /api/v1/admin/applications -> CatalogController (add/toggle internal & external apps)
 *   - apiResource /api/v1/admin/users        -> UserController (accounts + link to person_id)
 *   - apiResource /api/v1/admin/groups       -> GroupController
 *   - GET/PUT     /api/v1/admin/roles        -> RoleController (permission matrix)
 *   - GET         /api/v1/admin/entitlements -> EntitlementController@inspect
 *   - GET         /api/v1/admin/audit-logs   -> AuditController@index
 *   - GET/PUT     /api/v1/admin/settings     -> SystemController@settings
 *   - GET         /api/v1/admin/supervision  -> SystemController@supervision
 *
 *   [Internal App: Gestion RH] (middleware: auth:sanctum, active.user, app.access:rh)
 *   - Prefix /api/v1/rh/... -> RhController (read vs write checked per route + EnsureScopeAccess)
 *
 *   [Future Internal App Example: Promo / Any New App]
 *   - Prefix /api/v1/apps/{appKey}/... -> Protected automatically by `app.access:{appKey}`
 *
 *   [Interoperability Contract v1.0] (server/service auth + scope + audit)
 *   - GET  /api/v1/interop/establishments
 *   - GET  /api/v1/interop/teachers
 *   - GET  /api/v1/interop/teachers/{id}/promotion-snapshot
 *   - GET  /api/v1/interop/statutory-grids/{versionId}
 *   - POST /api/v1/interop/promotion-results
 *   - GET  /api/v1/interop/promotion-results/{id}
 */
