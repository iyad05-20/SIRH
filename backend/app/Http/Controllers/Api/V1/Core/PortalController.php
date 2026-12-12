<?php
/*
 * ============================================================================
 * PortalController.php — ERP Portal Launcher Controller
 * ============================================================================
 * Role:
 *   Serves the authenticated Portal frontend (`Portal.tsx`).
 *   Returns ONLY the applications the user is allowed to see (both internal
 *   and external), plus portal welcome/announcement config and notifications.
 *
 * Pattern Reference:
 *   Follows the exact same thin-controller pattern as AuthController:
 *   Request -> CatalogService / EntitlementService -> AppCatalogDTO[] JSON.
 *
 * Methods to Implement:
 *   - index(Request $request): JsonResponse
 *       Returns { config: SystemSettingsDTO, apps: AppCatalogDTO[] }.
 *   - notifications(Request $request): JsonResponse
 *       Returns scoped notifications / recent relevant events for the user.
 */
