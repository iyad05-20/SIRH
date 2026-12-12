<?php
/*
 * ============================================================================
 * EnsureAppAccess.php — Dynamic Application-Agnostic Authorization Middleware
 * ============================================================================
 * Purpose:
 *   Protects routes for ANY internal or future app without hardcoding app logic.
 *   Usage in routes/api.php:
 *     ->middleware('app.access:rh,read')
 *     ->middleware('app.access:rh,write')
 *     ->middleware('app.access:admin,write')
 *     ->middleware('app.access:{appKey},read')  // works for any future app!
 *
 * Behavior:
 *   Calls EntitlementService->inspect($user, $appKey):
 *   1. Checks that the Application exists and `active === true`.
 *   2. Resolves direct entitlement > highest active group entitlement > none.
 *   3. Ensures `admin` is strictly reserved to `technique` (zero auto RH access).
 *   4. Returns HTTP 403 (`FORBIDDEN`) if effective access < required level.
 */
