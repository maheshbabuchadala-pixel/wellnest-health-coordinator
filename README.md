# HealthConnect AI

A connected healthcare web application for patients, doctors, hospital administrators and super administrators.

## Architecture and stack

This project uses **React 19 + TypeScript + Vite + TanStack Start + Tailwind CSS 4**, **Lovable Cloud PostgreSQL and Auth**, **Lovable Cloud Realtime**, **Chart.js**, and the **Lovable AI Gateway SDK**. It does **not** use Express, MongoDB, or Socket.IO. TanStack server routes run on the hosting platform's Worker runtime. Database access and transactional booking run against Lovable Cloud, not local browser storage.

## Run locally

```sh
bun install
bun run dev -- --port 8080
```

Use the public Cloud configuration included in `.env`. Never add a service key or private AI credential to a `VITE_` variable. The AI server needs `LOVABLE_API_KEY` in its server environment; it is managed in Project Settings → Secrets. A locally exported environment must provide that private key separately. The deployed platform also provides server `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` for the same connected Cloud instance; local equivalents must match the public connection in `.env`.

```sh
bun run test -- --maxWorkers=2
bun run build
bun run preview
```

## Source organization

- `src/routes`: application pages and the authenticated `/api/assistant` streaming endpoint.
- `src/components`: dashboard, personal care pages, staff management, auth UI, and connected care state.
- `src/lib`: public directory server functions, healthcare rules, pagination and server-only AI code.
- `src/integrations/supabase`: generated Lovable Cloud clients and database contracts.
- `drizzle/migrations`: applied database schema, grants, privacy policies and business transactions. Managed by Lovable; do not hand-edit migration history.
- `src/test`: routing, appointment rules, emergency handling and complete pagination tests.

## First administrator setup

1. Register through the app and confirm the email link.
2. Supply the owner account email in the project chat and request first Super Administrator access. This must be an explicit owner-authorized data change; no first-user promotion, hidden credentials or self-assignment exists.
3. Super Administrator opens `/management`, adds a hospital, and grants hospital-admin and doctor roles to registered users.
4. Hospital Administrator adds verified doctors to the hospital using their account IDs. Doctors add future availability in `/management`.
5. Patients can then book actual available slots. New installations deliberately contain no invented hospitals, doctors, records or appointment statistics.

## User workflows

- **Patient**: confirm registration, save profile/emergency contact, find doctor, select future time, request appointment, optionally consent to medical-record sharing, track/cancel appointments, withdraw consent, add records/vitals, manage medicine times and mark doses taken.
- **Doctor**: view assigned appointments, confirm a request, read records only after confirmed consent, add consultation notes, complete past confirmed consultations, manage availability.
- **Hospital Administrator**: manage their own hospital's verified doctor roster, view hospital appointment registrations and aggregate appointment analytics. Cannot read patient medical notes simply because they are hospital staff.
- **Super Administrator**: create hospitals and grant/revoke staff roles. This role does not grant unrestricted medical-record access.
- **AI Assistant**: general healthcare information, terminology and prevention guidance; no diagnoses, prescriptions, medical-record access or booking tools. Every inference request revalidates the signed-in caller. Up to three JPG/PNG/WebP images per conversation (5 MB per original) can be attached with explicit AI-processing consent. Images are resized in the browser and sent inline; no public upload link or medical-record storage is created. The assistant describes visible information and readable terminology, not diagnoses, scan interpretations, or prescriptions. Full text and image conversation history is sent on each action; chats are session-only and are not saved to the database.

## Live updates and reminders

Appointment changes create private notifications and update subscribed clients without reloading. Doctor clients receive their own appointment notifications. The dashboard refetches data on reconnect. Medicine reminders are an **in-app daily schedule**, not push notifications, emails, SMS, or closed-app background delivery. No such delivery is claimed.

## Manual end-to-end verification

Use separate patient, doctor, hospital-admin, super-admin, and unrelated-patient accounts.

1. Confirm registration and login; verify a wrong password fails. Test password recovery via the email link and `/reset-password`.
2. Create hospital and verified doctor, grant doctor access, add a future slot.
3. Patient books slot; verify a second patient cannot book the same slot. Reopen the page to verify persistence.
4. Open two windows; doctor confirms appointment and verify patient status and notification update live.
5. Before consent and confirmation, doctor cannot read patient's records. After both, assigned doctor can read and write consultation notes. Unrelated doctors and administrators cannot read clinical notes.
6. Withdraw consent and verify access is removed. Revoke doctor role and verify directory deactivation and loss of record/status access.
7. Patient cannot confirm appointments or grant themselves staff roles. Completed/cancelled appointments cannot reopen; a future consultation cannot be marked completed.
8. Add a medical record, vital measurement and prescribed medicine schedule; reload and verify the saved values. Mark today's dose and verify the date persists.
9. Check English/Telugu and light/dark themes; signed-in preferences persist. Verify mobile menu and forms at 390px width.
10. Assistant: test a general terminology question, a request to diagnose/prescribe, and chest pain/breathing emergencies in both languages. Verify no private data appears and the emergency response directs to local emergency services.

## Verification status

26 automated business-rule, image validation/consent, and pagination tests, image preview/removal limits, public UI, language/theme controls, navigation, and guest authentication gates are checked. Signed-in browser checks were not run because temporary test-account creation was declined, and no owner account existed. Consequently actual email delivery, authenticated data writes, cross-account RLS workflows, live multi-account updates, and authenticated text/image AI inference remain to be exercised using real accounts.

## Healthcare deployment requirements

This is not a clinically validated medical device and no regulatory compliance certification is claimed. Before using real patient data, the owner must obtain a privacy/legal review, verify applicable healthcare requirements and provider agreements, approve retention and consent policies, validate the assistant clinically, confirm emergency details for the served region, and establish clinical and administrative operating procedures.
