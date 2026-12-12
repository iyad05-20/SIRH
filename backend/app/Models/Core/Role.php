<?php
/*
 * ============================================================================
 * app/Models/Core/Role.php — ERP & App Role Model
 * ============================================================================
 * Purpose:
 *   Stores dynamic roles (not hardcoded enums in DB) so future apps can define
 *   new roles without altering user columns.
 *
 * Logical Columns:
 *   - `id`, `key` (unique: 'central', 'local', 'gestionnaire', 'enseignant', 'technique', ...)
 *   - `label`, `scope_type` ('university' | 'establishment' | 'self' | 'technical')
 *   - `app_key` (nullable: null = global ERP role, or scoped to an app)
 *   - `metadata` (JSON nullable)
 *   - Pivot `role_user` supports primary + secondary roles per user.
 */
