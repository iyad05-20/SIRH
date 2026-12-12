<?php
/*
 * ============================================================================
 * config/services.php — Third-Party OAuth / External Service Credentials Guide
 * ============================================================================
 * Purpose:
 *   Stores Google OAuth / OpenID Connect configuration from `.env`.
 *
 * Key Settings to Add under `'google'`:
 *   - `client_id`       => env('GOOGLE_CLIENT_ID')
 *   - `client_secret`   => env('GOOGLE_CLIENT_SECRET')
 *   - `redirect`        => env('GOOGLE_REDIRECT_URI')
 *   - `allowed_domains` => explode(',', env('SUPERRH_ALLOWED_DOMAINS', 'uca.ac.ma'))
 *
 * Security Note:
 *   Never commit real client secrets to GitHub. Always read from `.env`.
 */
