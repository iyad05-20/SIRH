<?php
/*
 * ============================================================================
 * app/Models/Core/ExternalMapping.php — Cross-System ID Mapping Table
 * ============================================================================
 * Purpose:
 *   CRITICAL for DB flexibility & interop: production databases or external
 *   apps (`Promotion-UCA`, `MCH -> PES`, legacy Apogée/HR DB) have their own IDs.
 *   Never assume `local_id === external_id`.
 *
 * Logical Columns:
 *   - `id`
 *   - `entity_type` ('person' | 'establishment' | 'department' | 'grid')
 *   - `internal_id` (stable SIRH UUID/string)
 *   - `external_system` (e.g. 'promotion_uca', 'legacy_prod_db')
 *   - `external_id` (string ID in the other system)
 *   - `verified_by`, `verified_at`, `metadata` (JSON nullable)
 *   - Unique: (`entity_type`, `external_system`, `external_id`)
 */
