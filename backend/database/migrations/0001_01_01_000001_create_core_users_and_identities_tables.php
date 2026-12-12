<?php
/*
 * ============================================================================
 * Migration 0001: Core Users & External Identities
 * ============================================================================
 * Schema Flexibility Notes:
 *   - Uses UUID or stable string/bigint IDs and `softDeletes()`.
 *   - Includes nullable `metadata` JSON column on `users` so unexpected
 *     production attributes can be stored without altering table structure.
 *   - Separates `external_identities` (`provider`, `issuer`, `subject`) from
 *     `users` so authentication provider changes never break user records.
 *   - `person_id` is nullable and indexed without forcing a hard FK yet if the
 *     production RH table lives in a separate schema/database.
 */
