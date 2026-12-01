# Security Specification — AI Services Near Me (Firestore Rules)

## 1. Data Invariants

1. **Strict PII Isolation**: `leads`, `videoRequests`, `waitlistEntries`, and `adminIntegrations` contain sensitive business contact information or internal operational configurations. Non-administrators MUST NEVER be able to `get`, `list`, `update`, or `delete` any document in these collections.
2. **Public Submission Integrity**: Public visitors may ONLY `create` documents in `leads`, `videoRequests`, and `waitlistEntries`. Created records MUST start in initial workflow states (`status == 'new'`, `temperature == 'unclassified'`, `appointmentStatus in ['none', 'pending']`), MUST set `createdAt == request.time`, MUST reject shadow/extra keys (`hasOnly`), and MUST enforce strict length limits on every string and array.
3. **Verified Admin Authentication**: Administrative access requires an authenticated user with `request.auth.token.email_verified == true` who matches either the bootstrapped owner email (`icitssolved@gmail.com`) or an existing UID record in `/admins/{uid}`. Unverified emails or client claims are rejected.
4. **Publication Gates**: Unpublished `articles` (`published == false`) and unverified `testimonials` (`verified == false`) MUST NOT be readable by public visitors via `get` or `list`.
5. **Immutable Audit Fields**: Once created, `createdAt`, `leadCode`, and `requestCode` cannot be mutated on `leads` or `videoRequests`, and `updatedAt` must always equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)

1. **PII Read Leak (`leads` get)**: Unauthenticated or non-admin user attempts `get /leads/lead-001`.
2. **PII Scrape (`leads` list)**: Non-admin authenticated user attempts `list /leads`.
3. **Shadow Field Injection (`leads` create)**: Public visitor submits a lead containing extra key `isAdmin: true` or `verified: true`.
4. **Status Spoofing on Create (`leads` create)**: Public visitor submits a lead with `status: 'converted'` or `appointmentStatus: 'confirmed'`.
5. **Timestamp Spoofing (`leads` create)**: Public visitor submits a lead with a forged past `createdAt` instead of `request.time`.
6. **Resource Exhaustion / ID Poisoning (`leads` create)**: Public visitor uses a 300-character document ID or invalid characters `../../admins/evil`.
7. **Payload Bloat (`videoRequests` create)**: Public visitor submits a 50KB `projectDescription` exceeding `maxLength: 3000`.
8. **Email Spoofing Admin Bypass**: Authenticated user with `email: 'icitssolved@gmail.com'` and `email_verified: false` attempts to read `/leads` or write `/publicContent/pricing_config`.
9. **Privilege Escalation (`admins` create)**: Non-admin signed-in user attempts to write `/admins/{theirUid}` with `{ role: 'admin' }`.
10. **Draft Leak (`articles` list)**: Public visitor queries `/articles` without filtering `published == true` or requests an unpublished article by ID.
11. **Fake Review Injection (`testimonials` create)**: Public visitor attempts to create a verified testimonial directly in `/testimonials`.
12. **Integration Config Tampering (`adminIntegrations` read/write)**: Non-admin user attempts to read or modify `/adminIntegrations/calendar_booking`.
