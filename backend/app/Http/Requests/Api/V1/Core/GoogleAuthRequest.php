<?php
/*
 * ============================================================================
 * GoogleAuthRequest.php — Input Validation for Google Login
 * ============================================================================
 * Purpose:
 *   Validates incoming payload for `POST /api/v1/auth/google`:
 *   - Either `id_token` (string, required without `code`) from Google Identity Services
 *   - Or `code` + `redirect_uri` if using OAuth Authorization Code flow.
 *   Rejects malformed payloads with HTTP 422 before hitting AuthService.
 */
