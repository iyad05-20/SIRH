<?php
/*
 * ============================================================================
 * AppAuthorizationTest.php — Negative Security & Extensibility Tests
 * ============================================================================
 * Scenarios to Test:
 *   1. `technique` role cannot access `/api/v1/rh/*` -> 403.
 *   2. `local` user cannot access `admin` endpoints -> 403.
 *   3. Inactive app in `applications` blocks all access -> 403.
 *   4. User with `read` access on app X gets 403 on write endpoints for app X.
 *   5. Newly seeded dummy app `future_app` works immediately with `app.access:future_app`.
 */
