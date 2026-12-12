<?php
/*
 * ============================================================================
 * AuthFlowTest.php — Feature Tests for Google OAuth & External SSO Handoff
 * ============================================================================
 * Scenarios to Test:
 *   1. Valid Google token (@uca.ac.ma, email_verified=true, active user) -> 200 + AuthSessionDTO.
 *   2. Non-academic domain (e.g. @gmail.com) or unverified email -> 403.
 *   3. Inactive user -> 403 (`ACCOUNT_INACTIVE`).
 *   4. `/api/v1/auth/me` unauthenticated -> 401.
 *   5. External SSO handoff returns short-lived `code` (NO JWT in URL) and
 *      `/api/v1/sso/exchange` consumes it exactly once (replay -> 401/403).
 */
