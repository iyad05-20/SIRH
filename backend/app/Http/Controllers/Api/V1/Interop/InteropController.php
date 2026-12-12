<?php
/*
 * ============================================================================
 * InteropController.php — Interoperability Contract v1.0 Controller
 * ============================================================================
 * Role:
 *   Exposes the standardized v1 endpoints for external apps (starting with
 *   Promotion-UCA) as defined in `docs/INTEROPERABILITE-PROMOTION.md`:
 *     - GET  /api/v1/interop/establishments
 *     - GET  /api/v1/interop/teachers
 *     - GET  /api/v1/interop/teachers/{id}/promotion-snapshot
 *     - GET  /api/v1/interop/statutory-grids/{versionId}
 *     - POST /api/v1/interop/promotion-results (idempotent via transmissionId)
 *     - GET  /api/v1/interop/promotion-results/{id}
 *
 *   Delegates all logic to InteropService and returns InteropDTO shapes.
 */
