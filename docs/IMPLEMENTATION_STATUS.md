# SmartWell Implementation Status

Last updated: 2026-12-11 (Phase 2 + triage + security/analytics)

## Completed (Phase 1 - Project Initialisation)
- Inspected repo; scaffolded frontend (Vite+React+Tailwind) and backend (Spring Boot 3.3.5, Java 17, Maven Wrapper). Env-based config, CORS, health endpoint, docs.

## Completed (Phase 2 - Backend Core)
- Entities: `User`, `Department`, `SupportRequest`, `RequestUpdate` + enums (`Role`, `Category`, `RequestStatus`, `Priority`).
- Repos/DTOs/services/controllers for requests, departments, staff assignment/status; global `ApiError` handling; department+demo user seeding.
- APIs: health, departments, create/get request (id/ref), student history, staff list/assign/status.

## Completed (Milestone - Rule-based triage & recommendation)
- `TriageService` (explainable): category->active department mapping (ACADEMIC/FINANCIAL/WELLBEING/ACCESSIBILITY/ACCOMMODATION/OTHER/null fallback to General Student Services).
- Priority screening (preliminary keywords, not clinical/emergency assessment): default MEDIUM; HIGH (urgent/deadline today/due today/deadline tomorrow/due tomorrow/overdue/as soon as possible); URGENT (emergency/immediate danger/unsafe right now/self-harm/self harm/suicidal/hurt myself/harm myself).
- `humanReviewRequired` for WELLBEING/HIGH/URGENT/safety indicators. No auto-reject/resolve. Triage persisted + audit `RequestUpdate` recorded.

## Completed (Milestone 2 - Backend security & admin analytics)
- **Auth (JWT, stateless):** Spring Security + BCrypt + JJWT. Endpoints: `POST /api/auth/register` (STUDENT only), `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` (client-discard; token TTL enforced). Consistent 401/403 `ApiError`s. Secrets via env (`APP_JWT_SECRET`, `APP_JWT_EXPIRATION_SECONDS`, `APP_SEED_DEMO_PASSWORD`).
- **RBAC/IDOR protection (backend-enforced):** identity/role derived from JWT principal (not client IDs). STUDENT can create and view only own requests/history; STAFF/ADMIN can view requests and manage staff workflows; ADMIN only for analytics. Ownership violations return 403. `staffUserId`/client `studentId` no longer trusted for identity.
- **Admin analytics (real DB aggregation):** `GET /api/admin/dashboard/summary`, `/categories`, `/departments`, `/priorities` (ADMIN). Uses repository count/group-by queries; returns zeros for empty categories/statuses/priorities.
- **Data/privacy:** added `users.password_hash` (nullable for legacy rows; seeder fills missing hash, preserves existing users/data). No DB reset/drop. No secrets/passwords/tokens/sensitive descriptions logged.
- **Tests:** added `SecurityAndAdminIntegrationTest` (auth success/fail, register hashes+forces STUDENT, own-vs-other access 403, student blocked from staff/admin, staff blocked from admin, admin analytics, 401 unauth). Updated request integration tests for JWT. `.\mvnw.cmd clean test` => **BUILD SUCCESS** (Tests run: 20, Failures: 0, Errors: 0, Skipped: 0).

## Pending
- Frontend (still Phase 1 placeholder): auth UI, role-based routing, student/staff/admin dashboards wired to secured APIs.
- ContactPreference persistence (accepted, not stored) decision; pagination; richer admin management.
- Live PostgreSQL end-to-end verification with real env credentials (automated tests pass on H2).

## Known issues / notes
- Stateless JWT: logout is client-side token discard + expiry (no token blacklist). Acceptable for demo; document for production.
- Existing unsecured frontend not yet updated to new auth-required API contract.
- Automated tests use H2; Postgres runtime config unchanged (`ddl-auto=update`, no destructive migration).