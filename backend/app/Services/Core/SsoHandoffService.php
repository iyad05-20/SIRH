<?php
/*
 * ============================================================================
 * SsoHandoffService.php — Single Sign-On to External Apps (Safe Pattern)
 * ============================================================================
 * Role:
 *   Solves: "auth should be done once from main app, then directly
 *   authenticated when accessing external apps (with their URL provided)"
 *   WHILE respecting the security rule: "NEVER put raw JWT/session tokens in URLs."
 *
 * How It Works:
 *   1. User clicks an external app (e.g. MCH -> PES or Promotion-UCA) on Portal.
 *   2. Portal calls `POST /api/v1/sso/handoff/{appKey}`.
 *   3. Service verifies user has effective access (`read` or `write`) to `appKey`
 *      and that `app.kind === 'external'` with an HTTPS `base_url`.
 *   4. Generates a random, single-use, short-lived `handoff_code` (TTL ~60s)
 *      stored in cache/DB bound to (`user_id`, `app_key`, `issuer+subject`).
 *   5. Returns `{ launchUrl: "https://external-app.uca.ma/sso/callback?code=..." }`.
 *   6. External app backend calls `POST /api/v1/sso/exchange` (authenticated with
 *      app client credentials) with `code`, consumes it once, and gets back
 *      verified identity (`issuer`, `subject`, `email`, `roles`, `access_level`)
 *      to start its own local session.
 *   7. Fallback if external app uses Google OIDC directly: pass non-secret
 *      `login_hint` email / Google OIDC session so user avoids re-typing creds.
 */
