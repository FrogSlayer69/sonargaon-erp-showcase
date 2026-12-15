# Showcase and production architecture

## What the current site reveals

The signed-in student portal has a home dashboard, profile, notice board, admit cards, result search, teaching evaluation, program coordination, applications, mobile and online payments, course registration, major and supplementary processes, course reports, class and exam routines, exam results, and payment history. The home screen combines exam seat details, notices, a fee summary, and a long transaction ledger.

The current prototype turns those broad workflows into role-aware modules. Its records are fictional and are not copied from the signed-in ERP. The prototype has one application route; selecting a module changes its view in the client. This keeps the public demo quick to open and easy to explore.

## Recommended production shape

Start with a modular monolith. Keep one deployment and one relational database, but give each domain its own schema, service layer, permission checks, and route handlers. Split a domain into a separate service only when operational needs justify the cost.

```text
Browser / responsive PWA
        │
Next.js App Router (accessible role-based workspaces)
        │
Route handlers / server actions ── OIDC session + server-side authorization
        │
Domain modules
  identity · student records · academics · attendance · exams
  finance · notices · applications · reports · audit
        │
PostgreSQL ── Redis (optional cache/queue) ── object storage
        │
Background worker for receipts, exports, and notifications
```

### Stack

- **Web:** Next.js App Router, React, TypeScript, responsive CSS, accessible component primitives.
- **API:** Next.js route handlers for an initial modular monolith; versioned REST endpoints if mobile clients or external integrations need them.
- **Data:** PostgreSQL with reviewed migrations and a typed ORM such as Prisma or Drizzle.
- **Identity:** University SSO/OIDC where available; secure server-managed sessions. Never use a role selector as authorization.
- **Files:** Private object storage with short-lived signed links for documents and receipts.
- **Jobs:** A queue-backed worker for bulk messages, PDFs, and large exports.
- **Operations:** Vercel for the web layer, managed PostgreSQL and object storage in a region selected for the university’s data requirements; structured logs, backups, rate limits, and error monitoring.

### Suggested domain boundaries

| Domain | Core records | Important rules |
| --- | --- | --- |
| Identity and access | User, Role, Permission, Session | Enforce least privilege on every server request; record privileged changes. |
| Student records | Student, Program, Department, AcademicPeriod | Students see only their own profile; staff access is scoped to duties. |
| Academics | Course, Section, Enrollment, Schedule | Validate prerequisites, capacity, and add/drop periods transactionally. |
| Attendance | Meeting, AttendanceRecord | Teachers can edit only their assigned sections; preserve a change history. |
| Examinations | Assessment, Result, AdmitCard, SeatAssignment | Review, lock, and publish results through explicit approval states. |
| Finance | FeePlan, Invoice, Payment, Scholarship | Payment webhooks must be idempotent; never treat a browser redirect as proof of payment. |
| Notices and applications | Notice, Application, Decision | Track submission state and notify the right audience without leaking other records. |
| Audit and reporting | AuditEvent, ReportJob | Keep an immutable record of sensitive changes; use queued exports with scoped access. |

### Data model sequence

Start with users, roles, departments, programs, academic periods, students, faculty, courses, sections, enrollments, schedules, attendance, assessments, results, fee plans, invoices, payments, notices, applications, and audit events. Add relationships, unique constraints, indexes, and data-retention rules before building screens around them.

### Implementation sequence

1. Confirm workflows and permission matrix with the university’s registrar, finance, exam, faculty, and student representatives.
2. Design and review the schema, migrations, SSO session handling, and role/record-level authorization.
3. Build the student profile and course routine end to end, including service logic and permission checks.
4. Add registration, attendance, exams/results, notices/applications, and finance as separate domain slices.
5. Add audit events, monitoring, backups, rate limits, accessibility review, and load checks for registration and result windows.
6. Integrate payments and notifications only against the university’s authorized providers and staging environment.

## Privacy boundary

The source ERP is available over plain HTTP and the signed-in student view includes identifiable profile details and financial history. The showcase should never scrape, export, commit, or publish those records. Keep the public demo synthetic. A real integration needs HTTPS, written data access approval, a defined retention plan, and server-side access controls.


