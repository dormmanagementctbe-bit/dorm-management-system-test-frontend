# Dormitory Management System Security Plan

## Scope and Objectives

This document defines the security baseline for the Dormitory Management System (DMS) covering three roles:

- Student
- Admin
- Super Admin

Primary objectives:

- Protect user accounts and role boundaries
- Prevent unauthorized data access
- Protect sensitive student records
- Reduce risk from common web/API attacks
- Support monitoring, auditing, and incident response

---

## 1. Authentication Strategy

### Recommended approach

Use token-based authentication with short-lived access tokens and rotating refresh tokens.

### JWT vs Session-Based Authentication

- **Session-based auth**
  - Pros:
    - Tokens are not exposed to client JavaScript when session IDs are in httpOnly cookies
    - Easy server-side invalidation of sessions
  - Cons:
    - Requires centralized session store for horizontal scaling
    - More operational complexity in distributed deployments

- **JWT-based auth**
  - Pros:
    - Stateless access tokens scale well across multiple backend instances
    - Suitable for API-first frontend + backend architecture
    - Easy role claim embedding (`student`, `admin`, `superadmin`)
  - Cons:
    - Harder to revoke already-issued access tokens before expiration
    - Unsafe storage choices (e.g., localStorage) increase XSS impact

### Why JWT is chosen

JWT is chosen because DMS is a role-driven web application expected to scale and serve multiple UI modules and APIs. Stateless access tokens reduce backend session dependency and simplify horizontal scaling.

### Token storage strategy and tradeoffs

- **Preferred production model**
  - Access token: in-memory (frontend runtime state)
  - Refresh token: secure, `httpOnly`, `Secure`, `SameSite=Strict` cookie
- **Why**
  - Prevents JavaScript access to refresh token
  - Reduces token theft risk via XSS
- **localStorage tradeoff**
  - Easier implementation, but vulnerable to XSS token exfiltration
  - If used temporarily in development, do not treat as production-secure

---

## 2. Token Expiration and Refresh Logic

### Token lifetimes

- Access token expiration: **15 minutes**
- Refresh token expiration: **7 days**
- Optional idle timeout: revoke refresh token if inactive for 48 hours

### Refresh flow (step-by-step)

1. User logs in with credentials.
2. Backend validates credentials and role.
3. Backend issues:
   - Access token (15 min)
   - Refresh token (7 days, stored in secure httpOnly cookie)
4. Frontend sends access token in `Authorization: Bearer <token>`.
5. If access token expires:
   - Frontend calls `/auth/refresh` (cookie automatically sent by browser).
6. Backend verifies refresh token integrity and revocation status.
7. If valid:
   - Backend rotates refresh token (invalidate old, issue new)
   - Issues new access token
8. Frontend retries failed request with new access token.

### Invalid/expired token handling

- Expired access token: return `401 Unauthorized` with standardized error code.
- Invalid access token signature/claims: return `401`, no sensitive details.
- Invalid/expired/revoked refresh token:
  - Clear refresh cookie
  - Force re-authentication (redirect to `/login`)
  - Log security event for monitoring

### Refresh token security controls

- Store only hashed refresh token server-side (never plaintext)
- Bind refresh token to device/session metadata (IP/user-agent heuristics)
- Enable rotation on every refresh
- Revoke on logout, password change, or admin-forced sign-out

---

## 3. Role-Based Access Control (RBAC)

RBAC is enforced both:

- **Frontend routing** (UX-level guard)
- **Backend authorization middleware** (security enforcement source of truth)

### Role capabilities

- **Student**
  - View own profile
  - Dorm request
  - View assigned room
  - Submit complaints
  - Request dorm maintenance
  -

- **Admin**
  - Manage students
  - Manage rooms
  - Handle complaints
  - Assign rooms

- **Super Admin**
  - Manage admins
  - Manage system-wide settings
  - Access audit logs
  - Full system control

### RBAC matrix

| Action | Student | Admin | Super Admin |
|---|---|---|---|
| View own profile | Allow (self only) | Allow | Allow |
| View assigned room | Allow (self only) | Allow | Allow |
| Submit complaints | Allow | Allow | Allow |
| View payments | Allow (self only) | Allow | Allow |
| Manage students | Deny | Allow | Allow |
| Manage rooms | Deny | Allow | Allow |
| Handle complaints | Deny | Allow | Allow |
| Assign rooms | Deny | Allow | Allow |
| Manage admins | Deny | Deny | Allow |
| System settings | Deny | Deny | Allow |
| Access audit logs | Deny | Deny | Allow |
| Full system control | Deny | Deny | Allow |

### Enforcement notes

- Apply least-privilege by default
- Enforce row-level checks for student-owned resources (e.g., profile, payments)
- Never rely on client role claims alone; always verify on backend

---

## 4. Data Protection

Sensitive data in scope:

- UGR numbers
- Academic status
- Dismissal records

### Encryption at rest

- Enable database-level encryption for storage volumes
- Encrypt highly sensitive columns at application/database layer where feasible
- Protect encryption keys using managed KMS and strict key rotation policy

### Encryption in transit

- Enforce HTTPS (TLS 1.2+), redirect all HTTP to HTTPS
- Use HSTS for strict transport protection
- Use secure internal service-to-service TLS where applicable

### Access restrictions

- Restrict sensitive fields by role and ownership
- Ensure students only access their own records
- Restrict dismissal/academic status visibility to authorized staff roles

### Data minimization

- Collect only data required for dormitory operations
- Avoid exposing full records in list APIs; return minimal fields
- Apply retention and deletion policies for stale personal data

---

## 5. Planned Security Measures (Future Sprints)

### Input validation (frontend + backend)

- Frontend: schema-based validation for forms to improve UX and reduce bad input
- Backend: strict schema validation on all API inputs (required fields, types, bounds)
- Normalize and sanitize user-controlled text where needed

### SQL injection prevention

- Use ORM query builders for standard data access
- Use parameterized queries for all dynamic queries
- Disallow raw SQL unless code-reviewed and justified

### CORS policy configuration

- Allow only trusted frontend origins (no wildcard in production)
- Restrict methods and headers to required set
- Enforce credential policy intentionally for cookie-based refresh flow

### Rate limiting and API abuse protection

- Apply IP and account-based rate limits on auth and sensitive endpoints
- Add stricter limits for login, password reset, and token refresh endpoints
- Introduce temporary lockout/challenge on repeated failed attempts

---

## 6. Additional Best Practices

### Password hashing

- Hash passwords using **bcrypt** with appropriate cost factor (e.g., 12+)
- Never store plaintext passwords
- Consider Argon2 migration path for future hardening

### Logging and monitoring

- Log auth events: login success/failure, token refresh, logout, role changes
- Centralize logs and create alerting for anomalies (e.g., brute force, unusual role usage)
- Protect logs from tampering and restrict log access

### Error handling

- Return generic error messages to clients (no stack traces, SQL, or secret values)
- Use structured internal error codes for troubleshooting
- Separate operational logs from user-facing messages

### Secure headers

- Use Helmet (or equivalent) to enforce:
  - `Content-Security-Policy` (CSP)
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY` / `frame-ancestors`
  - `Referrer-Policy`
  - `Strict-Transport-Security`

---

## Implementation Priorities

1. Move from localStorage token persistence to secure cookie-based refresh flow
2. Enforce backend RBAC checks on all protected endpoints
3. Add input validation and rate limiting on auth/critical APIs
4. Add centralized audit logging and security alerting
5. Conduct periodic security review and dependency vulnerability scanning

---

## Review Cadence

- Security plan review: every sprint
- Threat model review: each major feature/release
- Penetration/security testing: before production release and quarterly thereafter

