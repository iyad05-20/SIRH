<?php
/*
 * ============================================================================
 * config/superrh.php — Global Foundation & Schema-Flexibility Configuration
 * ============================================================================
 * Purpose:
 *   Central configuration for the SuperRH ERP foundation so new apps and
 *   changing database layouts can be configured without modifying business code.
 *
 * Planned Keys:
 *   1. `auth`:
 *      - `allow_demo_login`: false in production, optional flag in local dev only.
 *      - `allowed_domains`: ['uca.ac.ma'] (configurable if @uca.ma is approved).
 *      - `sso_handoff_ttl_seconds`: 60 (short-lived single-use code for external apps).
 *   2. `apps`:
 *      - Default internal/external app keys and fallback config.
 *      - Allows registering new apps dynamically in DB `applications` table.
 *   3. `schema_flexibility`:
 *      - `table_prefix`: '' or configurable prefix if prod DB uses custom naming.
 *      - `external_person_table`: configurable table/connection name if prod HR
 *        data lives in a legacy or external database.
 *      - `column_map`: optional mapping overrides if prod column names differ
 *        from the logical model (e.g., `full_name` vs `nom`).
 */
