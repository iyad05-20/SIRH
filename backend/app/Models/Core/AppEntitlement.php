<?php
/*
 * ============================================================================
 * app/Models/Core/AppEntitlement.php — Polymorphic Direct/Group App Access
 * ============================================================================
 * Purpose:
 *   Unified table storing who can access which application and at what level.
 *   Supports BOTH direct user grants and group grants cleanly:
 *
 * Logical Columns:
 *   - `id`
 *   - `application_id` (FK -> applications.id)
 *   - `subject_type` ('user' | 'group' | 'role')
 *   - `subject_id` (ID of user, group, or role)
 *   - `access_level` ('inherit' | 'none' | 'read' | 'write')
 *   - `scope_override` (JSON nullable, e.g. specific establishment if needed later)
 *   - Unique constraint: (`application_id`, `subject_type`, `subject_id`)
 */
