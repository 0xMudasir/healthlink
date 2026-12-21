# HealthLink

A role-based healthcare platform where patients book appointments, admins manage the clinic workflow, and doctors run
each patient's treatment with checkups, prescriptions, follow-ups and notifications.

Built as the final term project for the Full Stack Programming Lab at Air University (BS Software Engineering).

![HealthLink admin overview with doctor, patient and appointment counts](docs/images/admin-overview.png)

## Features

- **Authentication and roles:** registration, bcrypt-hashed passwords, JWT login, protected routes and role-based
  access for Admin, Doctor and Patient, enforced in both the API and the Next.js middleware.
- **Doctor and patient management:** full CRUD for admins with validation; each profile comes with its own login
  account.
- **Appointments:** patients book, admins and doctors approve, reject or complete, and admins assign a doctor. Each
  role sees only its own appointments.
- **Treatments:** start from a confirmed appointment, record checkups with vitals, schedule follow-ups and update the
  status.
- **Prescriptions:** medications with dosage, frequency and duration, linked to appointments.
- **Notifications:** an in-app bell (polling every 20 seconds) and Nodemailer emails on booking, confirmation,
  follow-up and prescription.
- **Interface:** responsive dashboards for each role, reusable components, toasts, status badges and confirmation
  dialogs.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, Tailwind CSS, Axios, react-hot-toast |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JWT, bcrypt |
| Email | Nodemailer |

## Getting started

Prerequisites: Node.js 18+ and MongoDB running locally (`mongodb://localhost:27017`).

### 1. Backend

Create `backend/.env` (it is git-ignored):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/healthlink
JWT_SECRET=change-me
JWT_EXPIRES_IN=7d
EMAIL_USER=your_email@gmail.com      # optional: emails are logged to the console until set
EMAIL_PASS=your_app_password         # Gmail app password
CLIENT_URL=http://localhost:3000
```

```bash
cd backend
npm install
npm run seed        # 1 admin, 15 doctors, 15 patients
npm run dev         # http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev         # http://localhost:3000
```

The frontend reads `NEXT_PUBLIC_API_URL` from `frontend/.env.local` (default `http://localhost:5000/api`).

## Usage

Sign in with a seeded account. The password for every seeded account is `password123`.

| Role | Email |
|---|---|
| Admin | `admin@healthlink.com` |
| Doctors | `doctor1@healthlink.com` to `doctor15@healthlink.com` |
| Patients | `patient1@healthlink.com` to `patient15@healthlink.com` |

A typical flow:

1. A **patient** books an appointment.
2. The **admin** confirms it and assigns a doctor.
3. The **doctor** starts a treatment, records checkups, schedules follow-ups and writes prescriptions.
4. The patient is notified in the app and by email at each step.

## API

| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Signed in |
| GET / POST | `/api/doctors` | GET: signed in · POST: Admin |
| GET / PUT / DELETE | `/api/doctors/:id` | GET: signed in · PUT, DELETE: Admin |
| GET / POST | `/api/patients` | Admin, Doctor |
| PUT / DELETE | `/api/patients/:id` | Admin |
| POST | `/api/appointments` | Patient |
| GET | `/api/appointments` | Signed in (filtered by role) |
| PUT | `/api/appointments/:id/status` | Admin, Doctor |
| GET / POST | `/api/treatments` | GET: signed in (filtered) · POST: Doctor, Admin |
| GET / PUT | `/api/treatments/:id` | GET: signed in · PUT: Doctor, Admin |
| GET / POST | `/api/prescriptions` | GET: signed in (filtered) · POST: Doctor, Admin |
| GET | `/api/prescriptions/:id` | Signed in |
| GET | `/api/notifications` | Signed in |
| PUT | `/api/notifications/:id/read`, `/read-all` | Signed in |

## Project structure

```
backend/
  config/        MongoDB connection
  models/        User, Doctor, Patient, Appointment, Treatment, Prescription, Notification
  controllers/   one controller per resource
  routes/        one router per resource
  middleware/    JWT verification and role guard
  utils/         email, notifications, tokens, errors, seed script
  server.js      Express entry point
frontend/
  app/           login and register, plus admin, doctor and patient dashboards
  components/    sidebar, navbar, notification bell, cards, tables, modals, badges
  context/       auth session
  lib/api.js     Axios instance with the JWT interceptor
  middleware.js  protected routes and role isolation
```

## Testing

Step-by-step manual test guides:

- Backend: [backend/TESTING.md](backend/TESTING.md), REST calls for every endpoint.
- Frontend: [frontend/TESTING.md](frontend/TESTING.md), browser click-paths and a middleware check.

## Roadmap

- Automated API and UI tests to replace the manual guides.
- Real-time notifications instead of polling.
- Docker Compose setup and a public demo.

## License

Released under the [MIT License](LICENSE).

## Contact

Mudasir Ali · GitHub [@0xMudasir](https://github.com/0xMudasir)
