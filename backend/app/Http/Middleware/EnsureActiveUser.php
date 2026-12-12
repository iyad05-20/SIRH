<?php
/*
 * ============================================================================
 * EnsureActiveUser.php — Global Active Account Guard Middleware
 * ============================================================================
 * Purpose:
 *   Runs on every authenticated `/api/v1/*` request after `auth:sanctum`.
 *   Verifies that the authenticated user still exists and has `active === true`.
 *   If deactivated mid-session, returns HTTP 403 (`ACCOUNT_INACTIVE`).
 */
