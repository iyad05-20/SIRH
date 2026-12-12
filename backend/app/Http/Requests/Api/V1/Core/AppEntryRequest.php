<?php
/*
 * ============================================================================
 * AppEntryRequest.php — Input Validation for Registering/Updating Catalog Apps
 * ============================================================================
 * Purpose:
 *   Validates fields when adding/updating an internal or external app in the
 *   SuperRH catalog (`key`, `name`, `kind` in `internal|external`, `base_url`
 *   required HTTPS URL when external, `sso_mode`, `allowed_roles`, `active`).
 */
