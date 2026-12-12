<?php
/*
 * ============================================================================
 * app/Models/Rh/PersonPlaceholder.php — Flexible RH Person Link Placeholder
 * ============================================================================
 * Purpose:
 *   Minimal placeholder showing how Core (`User.person_id`) connects to the
 *   RH domain without hardcoding the final RH production table structure yet.
 *   Can point to `rh_people` OR an external/configurable table via
 *   `config('superrh.schema_flexibility.external_person_table')`.
 */
