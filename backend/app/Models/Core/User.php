<?php
/*
 * ============================================================================
 * app/Models/Core/User.php — Core ERP Account Model (DB-Flexible)
 * ============================================================================
 * Purpose:
 *   Represents an authenticated ERP user account.
 *   Deliberately separated from:
 *     - `ExternalIdentity` (so changing OIDC/SSO providers never breaks users)
 *     - `Rh\PersonPlaceholder` (so teacher HR records can live in a separate
 *       schema or legacy DB table without breaking login!)
 *
 * Logical Columns (adaptable via `$table` and Repository mapping):
 *   - `id` (UUID / bigIncrements)
 *   - `name` (string)
 *   - `email` (string, unique, institutional e.g. @uca.ac.ma)
 *   - `primary_role_key` (string: central|local|gestionnaire|enseignant|technique)
 *   - `establishment_code` (nullable string, e.g. ENSA, FSSM)
 *   - `person_id` (nullable string/UUID, controlled link to HR person record)
 *   - `active` (boolean, default true)
 *   - `metadata` (JSON/JSONB nullable — absorbs future prod columns safely)
 *   - `created_at`, `updated_at`, `deleted_at` (SoftDeletes for safe archiving)
 */
