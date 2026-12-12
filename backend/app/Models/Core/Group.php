<?php
/*
 * ============================================================================
 * app/Models/Core/Group.php — User Group Model
 * ============================================================================
 * Purpose:
 *   Groups users together to grant inherited application access (`none`,
 *   `read`, `write`) cleanly via `group_user` + `app_entitlements`.
 *
 * Logical Columns:
 *   - `id`, `name`, `description`, `active` (boolean), `metadata` (JSON)
 */
