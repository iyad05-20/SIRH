<?php
/*
 * ============================================================================
 * AuthService.php — Core Authentication Logic (Google OIDC / OAuth2)
 * ============================================================================
 * Role:
 *   Stepping-stone service for the `rayan` plan. Encapsulates all Google login
 *   and session resolution rules independently of HTTP controllers and raw DB.
 *
 * Step-by-Step Responsibilities:
 *   1. Verify Google token signature, `iss` (accounts.google.com), `aud`
 *      (GOOGLE_CLIENT_ID), `exp`, `email_verified === true`, and `hd`
 *      against `config('superrh.auth.allowed_domains')` (e.g. `uca.ac.ma`).
 *   2. Lookup identity in `external_identities` by (`provider='google'`,
 *      `issuer`, `subject`) via UserRepositoryInterface.
 *      NEVER rely on display name or mutable email alone as primary key.
 *   3. If first login: either match a pre-authorized inactive/pending account
 *      by institutional email (if allowed) or reject with 403 (`NOT_PROVISIONED`).
 *   4. Verify `user.active === true`.
 *   5. Establish Sanctum session/cookie (or API token) and call
 *      EntitlementService to load effective apps & permissions.
 *   6. Record login event via AuditService and return AuthSessionDTO.
 */
