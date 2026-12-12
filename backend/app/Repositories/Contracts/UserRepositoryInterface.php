<?php
/*
 * ============================================================================
 * UserRepositoryInterface.php — Flexible Data Access Boundary for Users
 * ============================================================================
 * Why Repositories Exist:
 *   Production DB schema (table names, columns, or even DB splits) may change
 *   later. Services depend ONLY on this interface (`findByGoogleIdentity`,
 *   `findByEmail`, `findById`, `saveUser`), never on raw SQL or Eloquent column
 *   names directly.
 */
