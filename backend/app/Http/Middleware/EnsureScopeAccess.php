<?php
/*
 * ============================================================================
 * EnsureScopeAccess.php — Multi-Level Scope Guard Middleware
 * ============================================================================
 * Purpose:
 *   Server-side enforcement of the scope rules from `src/core/rhAccess.ts`:
 *   - `central`: university-wide scope
 *   - `local` / `gestionnaire`: restricted to user's `establishment_id`
 *   - `enseignant`: restricted strictly to user's linked `person_id` (403 if unlinked)
 *   - `technique`: ZERO automatic access to RH data
 *
 *   Attaches a resolved `AccessContext` object to the request so services
 *   filter queries cleanly without duplicating scope checks.
 */
