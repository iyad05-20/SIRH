<?php
/*
 * ============================================================================
 * app/Models/Core/Permission.php — Fine-Grained Permission Model
 * ============================================================================
 * Purpose:
 *   Decouples capability keys (`rh.create`, `rh.edit`, `rh.career`, or future
 *   `promo.campaign.manage`) from roles via N:N `permission_role` pivot.
 *
 * Logical Columns:
 *   - `id`, `app_key`, `key` (unique per app), `label`, `description`
 */
