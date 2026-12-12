<?php
/*
 * ============================================================================
 * config/cors.php — Cross-Origin Resource Sharing Configuration Guide
 * ============================================================================
 * Purpose:
 *   Allows the React frontend (e.g. http://localhost:3000 in dev, or the
 *   official portal domain in prod) to call Laravel `/api/v1/*` endpoints.
 *
 * Key Settings to Configure:
 *   - `paths`: ['api/*', 'sanctum/csrf-cookie']
 *   - `allowed_origins`: [env('FRONTEND_URL', 'http://localhost:3000')]
 *     (NEVER use '*' when `supports_credentials` is true!)
 *   - `allowed_methods`: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
 *   - `allowed_headers`: ['Content-Type', 'X-Requested-With', 'X-CSRF-TOKEN', 'Authorization', 'Accept']
 *   - `supports_credentials`: true (required for HttpOnly session cookies)
 */
