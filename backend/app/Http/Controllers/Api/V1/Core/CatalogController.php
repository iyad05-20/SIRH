<?php
/*
 * ============================================================================
 * CatalogController.php — Dynamic Application Registry Controller (Admin)
 * ============================================================================
 * Role:
 *   Allows Super Admin ERP (`technique`) to register new internal or external
 *   apps, configure their URLs, SSO mode, active state, and allowed roles.
 *   This is what makes SuperRH extensible to future apps without code changes.
 *
 * Pattern Reference:
 *   Thin controller -> CatalogService -> EloquentCatalogRepository -> AppCatalogDTO.
 */
