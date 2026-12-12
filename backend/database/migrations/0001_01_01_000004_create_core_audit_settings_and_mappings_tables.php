<?php
/*
 * ============================================================================
 * Migration 0004: Audit Logs, System Settings & External ID Mappings
 * ============================================================================
 * Purpose:
 *   Creates:
 *   - `audit_logs` (immutable operational + security trace with before/after JSON)
 *   - `system_settings` (flexible key-value JSON settings)
 *   - `external_mappings` (maps SIRH internal IDs to Promotion-UCA / legacy prod IDs)
 *   - `sso_handoff_codes` (optional DB fallback if Redis/cache is not used for
 *     short-lived single-use external SSO handoff codes)
 */
