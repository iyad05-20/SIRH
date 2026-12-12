<?php
/*
 * ============================================================================
 * EloquentCatalogRepository.php — Flexible Data Access for App Registry
 * ============================================================================
 * Purpose:
 *   Reads/writes `applications` table (internal & external apps) and maps to
 *   `AppCatalogDTO`. Allows adding/changing DB columns or `metadata` JSON
 *   fields without touching CatalogService or PortalController.
 */
