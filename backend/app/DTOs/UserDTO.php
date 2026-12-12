<?php
/*
 * ============================================================================
 * UserDTO.php — API Output Contract for User Identity
 * ============================================================================
 * Why DTOs Exist (DB-Change Protection):
 *   Even if the production DB renames columns (`name` -> `full_name`) or splits
 *   tables, this DTO guarantees the React frontend ALWAYS receives the exact
 *   same JSON keys (`id`, `name`, `email`, `primaryRole`, `roles`,
 *   `establishmentCode`, `personId`, `active`).
 */
