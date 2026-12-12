<?php
/*
 * ============================================================================
 * app/Models/Core/ExternalIdentity.php — OIDC / Google Identity Link Model
 * ============================================================================
 * Purpose:
 *   Stores immutable external authentication bindings (`provider + issuer +
 *   subject`). A single user can link Google today and another institutional IdP
 *   tomorrow without modifying `users`.
 *
 * Logical Columns:
 *   - `id`
 *   - `user_id` (FK -> users.id)
 *   - `provider` (string, e.g. 'google')
 *   - `issuer` (string, e.g. 'https://accounts.google.com')
 *   - `subject` (string, unique Google `sub` claim)
 *   - `email_at_auth` (string, audited snapshot)
 *   - `last_login_at` (timestamp nullable)
 *   - `metadata` (JSON nullable)
 *   - Unique constraint: (`provider`, `issuer`, `subject`)
 */
