<?php
/*
 * ============================================================================
 * AuditActionMiddleware.php — Automatic Audit Trail Middleware
 * ============================================================================
 * Purpose:
 *   Records structured audit entries (`actor_user_id`, `app_key`, `category`,
 *   `action`, `target_type`, `target_id`, `ip_address`, `metadata`) for
 *   state-changing requests (POST/PUT/PATCH/DELETE) and sensitive exports.
 */
