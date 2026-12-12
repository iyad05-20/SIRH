<?php
/*
 * ============================================================================
 * app/Models/Core/AuditLog.php — Immutable Structured Audit Trail Model
 * ============================================================================
 * Purpose:
 *   Replaces `localStorage` audit strings with server-persisted audit logs.
 *
 * Logical Columns:
 *   - `id`
 *   - `actor_user_id` (nullable FK -> users.id), `actor_label` (snapshot email/role)
 *   - `app_key` (e.g. 'core', 'rh', 'interop')
 *   - `category` ('Session' | 'Configuration' | 'Groupes' | 'Utilisateurs' | 'Permissions' | 'Applications' | 'Métier' | 'Interop')
 *   - `action` (string), `target_type` (nullable), `target_id` (nullable)
 *   - `before_state` (JSON nullable), `after_state` (JSON nullable)
 *   - `ip_address`, `user_agent`, `created_at`
 */
