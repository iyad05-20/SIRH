<?php
/*
 * ============================================================================
 * InteropService.php — Interoperability Contract v1.0 Service
 * ============================================================================
 * Role:
 *   Implements server-side contract logic matching `src/interop/adapters.ts`:
 *   - Dynamic establishment & paginated teacher feeds (filtered by scope)
 *   - Immutable campaign snapshots (refuses unverified past dates)
 *   - Idempotent promotion proposal ingestion (`transmissionId` uniqueness)
 *   - Uses `external_mappings` so SIRH IDs never collide with external IDs.
 */
