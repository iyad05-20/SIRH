<?php
/*
 * ============================================================================
 * UserController.php — ERP Users & Account-to-Person Linking Controller
 * ============================================================================
 * Role:
 *   Manages user accounts, active/inactive status, primary/secondary roles,
 *   establishment scope, and controlled linking to an HR person record
 *   (`person_id` / external mapping).
 *
 * Note on DB Flexibility:
 *   Never assumes `users.id` equals `teachers.id`. Uses `external_identities`
 *   for Google login and `person_id` (or `external_mappings`) for HR dossier link.
 */
