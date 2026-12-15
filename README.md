# Sonargaon University Campus Portal

An interactive Next.js showcase inspired by the existing Sonargaon University student ERP. It demonstrates a clearer, responsive experience for students, faculty, and campus administrators.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Switch roles using the profile menu in the top right. The records and names in this app are fictional. It does not connect to the university ERP, accept credentials, process payments, or store personal information.

## Current showcase

- Student, faculty, and admin role views with role-specific navigation.
- Academic dashboard cards, semester progress, notices, schedules, and sample fee status.
- Clickable module views for registration, attendance, results, examinations, notices, finance, and other common workflows.
- Search, role switching, responsive mobile navigation, and action feedback.
- No login screen: demo visitors can move between sample roles immediately.

## Architecture direction

The prototype is deliberately a small Next.js App Router application with local sample data. A production ERP should grow as a modular monolith with a PostgreSQL-backed domain layer and server-enforced permissions. See [ARCHITECTURE.md](./ARCHITECTURE.md) for the proposed boundaries and rollout plan.

## Build

```bash
pnpm build
```


