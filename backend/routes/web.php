<?php
/*
 * ============================================================================
 * routes/web.php — Minimal Web Routes
 * ============================================================================
 * Purpose:
 *   Since SIRH-UCA uses a separate React/Vite SPA frontend, web routes stay
 *   minimal:
 *   - Optional `/sanctum/csrf-cookie` (provided automatically by Sanctum).
 *   - Optional `/health` endpoint for infrastructure load-balancer checks.
 *   - Optional browser OAuth redirect/callback if not handled under `/api/v1/auth/*`.
 */
