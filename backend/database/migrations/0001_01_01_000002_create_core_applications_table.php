<?php
/*
 * ============================================================================
 * Migration 0002: Dynamic Applications Catalog
 * ============================================================================
 * Purpose:
 *   Creates `applications` table supporting both internal modules (`rh`,
 *   `admin`, future internal apps) and external apps with URLs (`promotion`,
 *   `pes`, `call`, future external apps).
 *   Includes `sso_mode`, `base_url`, `active`, `config` JSON, and `softDeletes()`.
 */
