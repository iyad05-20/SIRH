<?php
/*
 * ============================================================================
 * EntitlementService.php — Global Access Resolution Service
 * ============================================================================
 * Role:
 *   Centralizes permission and app access calculation across ALL apps:
 *   - Inactive user -> `none`
 *   - Inactive app -> `none`
 *   - `admin` app -> reserved strictly to `technique` role
 *   - `technique` role -> zero automatic access to `rh` or business apps
 *   - Priority: explicit direct user access (`none|read|write`) overrides
 *     group inheritance; if `inherit`, take highest active group grant
 *     (`write` > `read` > `none`).
 *   - Role accumulation: aggregate permissions across `primary` + secondary
 *     roles cleanly without breaking scope boundaries.
 */
