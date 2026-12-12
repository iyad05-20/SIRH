<?php
/*
 * ============================================================================
 * EloquentUserRepository.php — Eloquent Implementation of UserRepositoryInterface
 * ============================================================================
 * Purpose:
 *   Translates between the current DB table/column names and `UserDTO` /
 *   domain entities. If a prod column or table changes, update ONLY this
 *   mapper + the Model `$fillable`/`$table`, leaving Services & Controllers
 *   100% untouched.
 */
