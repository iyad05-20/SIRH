<?php
/*
 * ============================================================================
 * Migration 0003: Flexible RBAC, Groups & App Entitlements
 * ============================================================================
 * Purpose:
 *   Creates:
 *   - `roles` + `role_user` (supports primary + secondary roles per user)
 *   - `permissions` + `permission_role` (app-scoped permission keys)
 *   - `groups` + `group_user`
 *   - `app_entitlements` (application_id, subject_type, subject_id, access_level)
 *   Notice: Every role, permission, and app entitlement is data-driven,
 *   so adding new apps later requires ZERO schema migrations.
 */
