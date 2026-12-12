# Plan Rayan — Backend Logic in Services, Controllers & Flexible Models (Beginner Guide)

**Goal:** Build the **SuperRH** foundation backend logic in Laravel cleanly so that:
1. Controllers stay tiny and easy to read.
2. Business logic lives in reusable Services.
3. Any future app (internal `rh`, internal `promo`, or external URL apps) plugs in without rewriting Auth or core routes.
4. Changes to the **production database** (renamed columns, new fields, or moved tables) do **not** break your Services or Controllers.

---

## Part 1 — How to Handle a Changing / Unknown Production Database

Since the production DB schema is not fully known yet, follow **4 simple rules** in the model & data layer:

1. **Separate Login Identity from User & HR Person**
   - `users`: core ERP account (`id`, `name`, `email`, `primary_role_key`, `establishment_code`, `person_id`, `active`, `metadata` JSON, `deleted_at`).
   - `external_identities`: Google `provider + issuer + subject` linked to `user_id`. If auth changes later, `users` stays intact.
   - `rh_people` (`PersonPlaceholder`): linked only via nullable `users.person_id` (or `external_mappings`). Core login works even if the HR DB lives elsewhere!
2. **Use Repositories (`app/Repositories/`)**
   - Services never call `User::where(...)` directly. They call `UserRepositoryInterface->findByGoogleIdentity($issuer, $subject)`.
   - If prod renames column `name` → `nom_complet` or changes table name, you edit **one** Eloquent Repository file (`EloquentUserRepository.php`) and **one** Model (`$table` / mapping), and zero Services break.
3. **Always Return DTOs (`app/DTOs/`)**
   - Controllers return `UserDTO` / `AppCatalogDTO` / `AuthSessionDTO`, never raw Eloquent models. That guarantees DB column changes never accidentally break the React frontend!
4. **Include `metadata` / `config` JSON Columns + `external_mappings`**
   - Extra prod attributes go in `metadata` JSON without emergency `ALTER TABLE` migrations.
   - `external_mappings` translates internal UUIDs to legacy/external IDs safely.

---

## Part 2 — Stepping-Stone Example: **Google OAuth / OIDC Auth Logic**

Master this single flow first. Notice the clean 4-step chain:
**`Route` → `FormRequest` (validate input) → `Controller` (thin) → `Service` (logic) → `Repository` (DB) → `DTO` (output)**

### Step 1: Validate Input (`app/Http/Requests/Api/V1/Core/GoogleAuthRequest.php`)
- Check that `id_token` is a non-empty string (return `422` automatically if missing).

### Step 2: Keep the Controller Thin (`app/Http/Controllers/Api/V1/Core/AuthController.php`)
```text
loginWithGoogle(GoogleAuthRequest $request):
  1. Call $sessionDto = $this->authService->authenticateWithGoogle($request->validated('id_token'));
  2. Return response()->json($sessionDto->toArray(), 200);
```
*No Google verification, no database queries, and no permission math inside the controller!*

### Step 3: Put All Logic in `AuthService` (`app/Services/Core/AuthService.php`)
1. **Verify the Google Token** (using `google/apiclient` or OIDC JWKS):
   - Check cryptographic signature, `iss` (`https://accounts.google.com`), `aud === config('services.google.client_id')`, and `exp > now()`.
   - Check `email_verified === true`.
   - Check hosted domain (`hd`) or email domain against `config('superrh.auth.allowed_domains')` (initially `uca.ac.ma`). If invalid → throw `403`.
2. **Find the User via Repository** (`UserRepositoryInterface`):
   - First look up by (`provider='google'`, `issuer`, `subject`) in `external_identities`.
   - If not linked yet, look up pre-created user by `email` (optional controlled onboarding) and attach the `ExternalIdentity` (`issuer + subject`). If no account exists → throw `403` (`NOT_PROVISIONED`).
   - Check `$user->active === true`. If false → throw `403` (`ACCOUNT_INACTIVE`).
3. **Establish Session & Load Global Context**:
   - Log the user in via Laravel session (`Auth::login($user)`) and regenerate session ID.
   - Call `CatalogService->listForUser($user)` (which uses `EntitlementService` to filter internal + external apps the user can access).
   - Call `AuditService->record('Session', 'Connexion Google', $user)`.
4. **Return `AuthSessionDTO`**:
   - Contains `{ user: UserDTO, apps: AppCatalogDTO[], permissions: ... }`.

---

## Part 3 — Complete Task List (Ordered from Easiest to Hardest)

Do these in order. Notice which tasks **repeat the Auth example** vs. which ones introduce a **new concept**.

### Task 1 (Easy) — System Settings & Portal Overview
- **Files**: `SystemController`, `PortalController`, `SystemService`, `SystemSetting`
- **How to do it**: **Same pattern as Auth example** (`Controller -> Service -> Model/Repository -> DTO`). Read/write key-value JSON rows in `system_settings` (`welcome`, `announcement`, `support_email`).

### Task 2 (Easy) — Dynamic App Catalog CRUD (Internal & External Apps)
- **Files**: `CatalogController`, `AppEntryRequest`, `CatalogService`, `EloquentCatalogRepository`, `Application`, `AppCatalogDTO`
- **How to do it**: **Same pattern as Auth example**. Validate URL (`https://` required when `kind === 'external'`), save via `EloquentCatalogRepository`, log change in `AuditService`, return `AppCatalogDTO`.

### Task 3 (Easy) — Structured Audit Logs (Read + Export)
- **Files**: `AuditController`, `AuditService`, `AuditLog`
- **How to do it**: **Same pattern as Auth example**. Filter by `category`, `actor`, and search text; paginate (`15` per page); stream JSON/CSV export.

### Task 4 (Medium) — Users, Groups & Role Permission Matrix CRUD
- **Files**: `UserController`, `GroupController`, `RoleController`, `User`, `Group`, `Role`, `Permission`
- **How to do it**: **Same pattern as Auth example**, using `EloquentUserRepository` and `EloquentEntitlementRepository`.
  - Remember: in `UserController`, allow linking a `user` to `person_id` cleanly (never force `users.id == person_id`).

### Task 5 (Medium — *Different Logic*) — Global Entitlement Resolution (`EntitlementService`)
- **Why it is different**: Instead of simple CRUD, this is a **pure rule engine** that decides `none` | `read` | `write` for ANY app.
- **How to implement**:
  1. If `!$user->active` or `!$app->active` → return `'none'`.
  2. If `$app->key === 'admin'` → allow ONLY if `$user` has role `'technique'`, else `'none'`.
  3. If `$user` has role `'technique'` and `$app->key !== 'admin'` → return `'none'` (no automatic RH access!).
  4. Check direct `app_entitlements` (`subject_type = 'user'`). If present and `!== 'inherit'`, return that level.
  5. Otherwise check all active `groups` the user belongs to: if any grants `'write'` → `'write'`, else if `'read'` → `'read'`, else `'none'`.
  6. Accumulate permissions cleanly across primary + secondary roles (`roles` relation).

### Task 6 (Medium — *Different Logic*) — Global Middleware (`EnsureActiveUser`, `EnsureAppAccess`, `EnsureScopeAccess`)
- **Why it is different**: Middleware runs **before** controllers so you never duplicate security checks.
- **How to implement**:
  1. `EnsureActiveUser`: rejects inactive users with `403`.
  2. `EnsureAppAccess`: reads `$appKey` and `$requiredLevel` (`read`/`write`) from the route (`app.access:rh,write` or `app.access:future_app,read`), calls `EntitlementService`, and aborts `403` if insufficient. **This automatically supports any future internal app!**
  3. `EnsureScopeAccess`: builds an `AccessContext` (`central` = all, `local`/`gestionnaire` = `$user->establishment_code`, `enseignant` = `$user->person_id` only, `technique` = blocked) and attaches it to the request.

### Task 7 (Harder — *Different Logic*) — External App Single Sign-On (`SsoHandoffService`)
- **Why it is different**: Coordinates two separate servers without putting tokens in URLs.
- **How to implement**:
  1. `issueCode($user, $appKey)`: confirm app is `external`, `active`, and `EntitlementService` grants at least `read`. Generate a cryptographically random 64-char `code`, store `{ user_id, app_key, access_level }` in Laravel Cache (`Cache::put("sso:$code", ..., 60)`), and return `base_url . '/sso/callback?code=' . $code`.
  2. `exchangeCode($appKey, $clientSecret, $code)`: verify `$clientSecret` against `Application->sso_client_secret_hash`, atomically pull & delete `sso:$code` from Cache (`Cache::pull`), and return the verified `UserDTO` + `access_level`.

### Task 8 (Harder — *Different Logic*) — Interoperability & Schema Mapping (`InteropService`, `ExternalMapping`)
- **Why it is different**: Handles cross-system ID translation and idempotent writes.
- **How to implement**:
  1. Look up/store ID pairs in `external_mappings` (`entity_type`, `internal_id`, `external_system`, `external_id`).
  2. On `POST /api/v1/interop/promotion-results`, run inside `DB::transaction()` and reject duplicate `transmissionId` cleanly (idempotency).

### Task 9 (Later Phase — Do Not Focus Now) — Internal `RH` Module (`RhController`)
- Once Tasks 1–7 pass tests, plug RH endpoints behind `middleware(['auth:sanctum', 'active.user', 'app.access:rh', 'scope.access'])`. It will reuse the exact same `Controller -> Service -> Repository -> DTO` flow from Auth.

---

## Testing Checklist for Rayan (`tests/Feature/Core/`)
1. Run `AuthFlowTest`: valid `@uca.ac.ma` login, rejected `@gmail.com`, inactive account `403`, unauthenticated `401`, SSO one-time `code` works once and fails on replay.
2. Run `AppAuthorizationTest`: `technique` blocked from `rh`, `local` blocked from `admin`, inactive app returns `403`, `read`-only user blocked on `POST/PUT`, and a dummy newly-added app (`future_app`) works immediately with `app.access:future_app`.
