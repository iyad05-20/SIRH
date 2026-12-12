<?php
/*
 * ============================================================================
 * AuthController.php — Global Authentication & External SSO Handoff Controller
 * ============================================================================
 * Role:
 *   Thin HTTP controller handling login, session inspection, logout, and
 *   generating one-time SSO handoff codes for external apps.
 *
 * Golden Rule for Beginners:
 *   Controllers NEVER verify Google tokens or query DB tables directly.
 *   They only: 1) Validate HTTP input (FormRequest), 2) Call AuthService or
 *   SsoHandoffService, 3) Return a standardized JSON DTO response.
 *
 * Methods to Implement:
 *   - loginWithGoogle(GoogleAuthRequest $request): JsonResponse
 *       Calls AuthService->authenticateWithGoogle($request->validated()),
 *       logs AuditLog ('Session'), returns AuthSessionDTO (user + apps).
 *   - me(Request $request): JsonResponse
 *       Calls AuthService->getSessionProfile($request->user()),
 *       returns current user, active roles, scope, and effective app catalog.
 *   - logout(Request $request): JsonResponse
 *       Calls AuthService->logout($request), invalidates session/token.
 *   - createExternalSsoHandoff(string $appKey, Request $request): JsonResponse
 *       Calls SsoHandoffService->issueCode($request->user(), $appKey).
 *       Returns a launch URL with a short-lived one-time `code` (NEVER a JWT
 *       or bearer token!) so external apps authenticate once seamlessly.
 *   - exchangeSsoCode(Request $request): JsonResponse
 *       Called server-to-server by an external app to trade the one-time
 *       `code` + client secret for verified user identity & app access level.
 */
