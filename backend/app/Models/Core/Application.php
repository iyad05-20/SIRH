<?php
/*
 * ============================================================================
 * app/Models/Core/Application.php — Dynamic Internal & External App Registry
 * ============================================================================
 * Purpose:
 *   Powers the SuperRH portal launcher AND dynamic route/SSO security.
 *   Adding a new internal app or external URL-based app requires ONLY inserting
 *   a row here + granting entitlements (no auth rewrite).
 *
 * Logical Columns:
 *   - `id`
 *   - `key` (unique slug: 'rh', 'promotion', 'pes', 'call', 'admin', etc.)
 *   - `name` (string)
 *   - `description` (text nullable)
 *   - `kind` (enum/string: 'internal' | 'external')
 *   - `base_url` (nullable HTTPS URL for external apps, e.g. https://cand-mch2pes.uca.ma)
 *   - `sso_mode` (string: 'none' | 'handoff_code' | 'oidc_hint')
 *   - `sso_client_secret_hash` (nullable string for server-to-server code exchange)
 *   - `category` (string)
 *   - `color` (string hex)
 *   - `active` (boolean)
 *   - `config` (JSON nullable — extra app-specific flags without schema changes)
 *   - `deleted_at` (SoftDeletes)
 */
