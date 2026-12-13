# JobSeeker

India's all-in-one portal for **private and government jobs**. JobSeeker connects job seekers, employers, and administrators on a single platform, with job discovery across all 28 states and 8 union territories.

- **Job seekers** search, apply, save jobs, upload a resume, and track application status.
- **Employers** build a company profile, post jobs, and manage applicants.
- **Admins** moderate users, employers, and listings, and verify government vacancies.

---

## Screenshot

**Find Jobs** — every open vacancy shows when applications open, the last date to apply, and a clear **Apply Now** action.

![Find Jobs page showing open vacancies with apply dates, deadlines, and Apply Now buttons](docs/screenshots/find-jobs.png)

---

## Highlights

- Private + government job search with keyword, category, location, qualification, experience, salary, and deadline filters
- Verified government vacancies with official notification PDFs and application links
- Role-based dashboards for job seekers, employers, and admins
- Resume uploads that are streamed only through authorised API routes
- Saved job searches in the browser, with one-click re-run
- Client-side route code splitting so the first page loads fast on mobile networks
- Clean, accessible UI built with Tailwind CSS and Lucide icons
- Input validation, rate limiting, Helmet security headers, and JWT auth

---

## Features

### Job Seekers

- Search and filter jobs by keyword, category, state/district/city, qualification, experience, job type, work mode, minimum salary, and closing date
- Sort by latest, oldest, highest salary, closing soon, or most viewed
- Save searches and reopen them later (stored locally in the browser)
- Browse private jobs, government jobs, companies, and detailed job pages
- Register / log in with role-based access
- Manage profile and upload a resume (PDF / DOC / DOCX)
- Apply to jobs with a cover letter
- Track application status: Submitted → Under Review → Shortlisted → Rejected / Hired
- Save jobs, receive notifications, and share job links

### Employers

- Company profile management with logo upload
- Post, edit, pause, and delete job listings
- Review applicants and update application status
- Dashboard with hiring stats and recent activity

### Administrators

- Manage users, employers, and jobs
- Approve / reject job postings
- Verify government job notifications against official sources
- Post official government jobs with notification PDFs
- View all applications and contact messages

---

## Tech Stack

**Frontend**

- React 18 + Vite
- React Router v6 (route-level lazy loading)
- Tailwind CSS
- Axios
- Lucide React icons

**Backend**

- Node.js + Express
- MongoDB + Mongoose
- JWT authentication (`jsonwebtoken`)
- bcryptjs password hashing
- Multer file uploads with per-field size limits
- Helmet, CORS, express-rate-limit, express-validator
- Morgan request logging

---

## Project Structure

```
JobSeeker/
├── client/                    # React + Vite frontend
│   ├── public/                # Static assets (favicon)
│   ├── src/
│   │   ├── components/        # Reusable UI components (incl. SavedSearches)
│   │   ├── context/           # Auth & Toast context
│   │   ├── hooks/             # Custom hooks
│   │   ├── layouts/           # Public & dashboard layouts
│   │   ├── pages/             # Route pages (public, dashboard, employer, admin)
│   │   ├── services/          # API client & service modules
│   │   └── utils/             # Constants, formatters, saved-search helpers
│   └── vite.config.js         # Dev proxy → backend
├── server/                    # Express REST API
│   ├── config/                # DB connection
│   ├── controllers/           # Route handlers
│   ├── data/                  # Static data (locations, categories)
│   ├── middleware/            # Auth, validation, uploads, errors, rate limits
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API route definitions
│   ├── uploads/               # Logos, profiles, notification PDFs (git-ignored)
│   ├── utils/                 # Seed scripts, tokens, shared query helpers
│   └── server.js              # App entry point
├── package.json               # Root scripts (workspace-level)
└── README.md
```

---

## Prerequisites

- **Node.js** 18 or newer
- **npm** 9 or newer
- **MongoDB** — local instance or a MongoDB Atlas cluster

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/ABHIJITH-AR/JobSeeker.git
cd JobSeeker
npm run install:all
```

`install:all` installs dependencies for both `server/` and `client/`.

### 2. Configure the server environment

Copy `server/.env.example` to `server/.env` and update the values:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/jobseeker?retryWrites=true&w=majority

JWT_SECRET=replace-this-with-a-long-random-secret-at-least-32-characters
JWT_EXPIRES_IN=7d

MAX_RESUME_MB=5
MAX_LOGO_MB=2
MAX_NOTIFICATION_MB=8

# Admin bootstrap (used by `npm run seed` / `npm run create-admin`)
ADMIN_NAME=Site Administrator
ADMIN_EMAIL=admin@jobseeker.in
ADMIN_PASSWORD=ChangeMe@12345
ADMIN_PHONE=9999999999
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NODE_ENV` | No | `development`, `test`, or `production` |
| `PORT` | No | API port (default `5000`) |
| `CLIENT_URL` | No | Comma-separated frontend origins allowed by CORS |
| `MONGO_URI` | **Yes** | MongoDB connection string |
| `JWT_SECRET` | **Yes** | At least 32 characters; server refuses to start otherwise |
| `JWT_EXPIRES_IN` | No | JWT lifetime (default `7d`) |
| `MAX_RESUME_MB` | No | Resume upload limit (default `5`) |
| `MAX_LOGO_MB` | No | Logo / profile photo limit (default `2`) |
| `MAX_NOTIFICATION_MB` | No | Government notification PDF limit (default `8`) |
| `ADMIN_*` | No | Bootstrap admin created by the seed scripts |

> Generate a strong secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

### 3. Configure the client environment

Copy `client/.env.example` to `client/.env`. In development the Vite dev server proxies `/api` and `/uploads` to `http://localhost:5000`, so the example defaults work out of the box:

```env
VITE_API_URL=/api
VITE_SERVER_URL=
```

When the API is hosted on a different origin, point both variables at it:

```env
VITE_API_URL=https://your-api.example.com/api
VITE_SERVER_URL=https://your-api.example.com
```

The dev server proxies `/api` and `/uploads` to `VITE_PROXY_TARGET`, which defaults to `http://localhost:5000`:

```env
VITE_PROXY_TARGET=http://localhost:5000
```

### 4. Seed the database

```bash
npm run seed
```

This creates the admin account defined in `server/.env`.

To also load demo employers and a demo job seeker:

```bash
npm run seed:demo --prefix server
```

### 5. Run the app

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/api/health

---

## Demo Accounts (`npm run seed:demo --prefix server`)

| Role       | Email                            | Password    |
|------------|----------------------------------|-------------|
| Job Seeker | `demo.seeker@jobseeker.in`       | `Demo@12345` |
| Employer   | `demo.employer@jobseeker.in`     | `Demo@12345` |
| Employer   | `hr.bharatinfotech@jobseeker.in` | `Demo@12345` |
| Employer   | `talent@keralacare.example`      | `Demo@12345` |
| Admin      | value of `ADMIN_EMAIL`           | value of `ADMIN_PASSWORD` |

> The demo job seeker has no resume uploaded — upload one from the **Resume** page to apply for private jobs.

---

## Saved Searches

Job seekers can save the current filters from any jobs listing:

1. Apply one or more filters on **Find Jobs**, **Private Jobs**, or **Government Jobs**.
2. Click **Save search** next to the sort dropdown.
3. Reopen a saved search from the chips above the results, or remove it with the × button.

Saved searches live in `localStorage` (`jobseeker_saved_searches`), so no account is required. Up to 10 searches are kept; duplicates are replaced automatically.

---

## Available Scripts

Run from the project root:

| Script                | Description                                       |
|-----------------------|---------------------------------------------------|
| `npm run install:all` | Install dependencies for server and client        |
| `npm run dev`         | Run backend and frontend together (concurrently)  |
| `npm run dev:server`  | Run backend only with nodemon                     |
| `npm run dev:client`  | Run frontend only with Vite                       |
| `npm run build`       | Build the frontend for production                 |
| `npm run seed`        | Seed the admin account                            |
| `npm run start`       | Start the backend in production mode              |

Server-only scripts (inside `server/`):

| Script                 | Description                              |
|------------------------|------------------------------------------|
| `npm run seed:demo`    | Seed admin + demo data                   |
| `npm run create-admin` | Create / promote an admin user           |

---

## API Overview

All endpoints are prefixed with `/api`. Authentication uses JWT in the `Authorization: Bearer <token>` header.

| Base Route           | Purpose                                                        |
|----------------------|----------------------------------------------------------------|
| `/api/auth`          | Register, login, logout, current user                          |
| `/api/users`         | Profile, resume upload/download, profile photo, password       |
| `/api/locations`     | States, districts, cities                                      |
| `/api/jobs`          | Listing, details, search & filters, create/update/delete       |
| `/api/applications`  | Apply, list, update status, download applicant resume          |
| `/api/employer`      | Employer profile, dashboard, jobs, applicants                  |
| `/api/admin`         | Users, employers, jobs, approvals, messages, government checks |
| `/api/notifications` | User notifications                                             |
| `/api/saved-jobs`    | Saved jobs                                                     |
| `/api/home`          | Homepage stats, latest jobs, categories, companies             |
| `/api/stats`         | Public platform statistics                                     |
| `/api/companies`     | Public company directory and profiles                          |
| `/api/contact`       | Contact-form submissions                                       |
| `/api/health`        | Health check                                                   |

Job list endpoints accept filters such as `q`, `sector`, `category`, `state`, `district`, `city`, `qualification`, `experience`, `jobType`, `workMode`, `remote`, `minSalary`, `deadlineWithinDays`, `sort`, and `page`.

---

## Roles & Access

| Role        | Dashboard Base | Access                                        |
|-------------|----------------|-----------------------------------------------|
| `jobseeker` | `/dashboard`   | Profile, resume, applications, saved jobs     |
| `employer`  | `/employer`    | Company profile, post/manage jobs, applicants |
| `admin`     | `/admin`       | Users, employers, jobs, approvals, messages   |

Registration only allows `jobseeker` and `employer`. Admin accounts are created with `npm run seed` or `npm run create-admin`.

---

## Security Notes

- Passwords are hashed with bcrypt; `JWT_SECRET` must be at least 32 characters.
- The API is rate-limited and hardened with Helmet.
- Resumes are **never served statically** — they are streamed only through protected, authorised API routes.
- Public static access is limited to company logos, profile images, and official notification PDFs.
- Uploads are validated by MIME type, extension, and per-field size limits.
- Invalid requests clean up any files Multer already wrote, and replacing a logo/PDF removes the old file.
- Search text is escaped before it becomes a regular expression.
- Never commit `.env` files or the `server/uploads/` directory (already ignored).

---

## Performance Notes

- Public pages are lazy-loaded with `React.lazy`, keeping the initial JS bundle small. The landing page is bundled eagerly for an instant first paint.
- Job listings use server-side filtering, sorting, and pagination.
- Company, category, and location aggregations run in MongoDB rather than the browser.

---

## Troubleshooting

**MongoDB connection fails**

- Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017/jobseeker`) or that your Atlas URI is correct.
- For Atlas, whitelist your current IP and URL-encode special characters in the password.

**No jobs appear / "Could not load jobs"**

- The frontend needs the API. Run `npm run dev` from the project root so both server and client start.
- If you only run the client, point the Vite proxy at your running API in `client/.env`:
  `VITE_PROXY_TARGET=http://localhost:5000`.
- Check `http://localhost:5000/api/health`; if it fails, the backend or database is not up.

**Server exits immediately**

- `JWT_SECRET` is missing or shorter than 32 characters. The server logs a fatal error on startup.

**CORS errors in the browser**

- Add the frontend origin to `CLIENT_URL` (comma-separated for multiple origins) and restart the API.
- Vercel preview URLs matching `https://jobseeker-*.vercel.app` are allowed by default.

**Uploads fail**

- Check `MAX_RESUME_MB`, `MAX_LOGO_MB`, and `MAX_NOTIFICATION_MB`.
- Resumes must be PDF/DOC/DOCX; logos and photos must be JPG/PNG/WEBP/GIF; notifications must be PDF.

**`EADDRINUSE` on port 5000**

- Stop the other process or change `PORT` in `server/.env`.

**Logged out unexpectedly**

- Tokens expire after `JWT_EXPIRES_IN` (7 days by default). Log in again.
- If a deployment serves the frontend and API from different sites, set `VITE_API_URL` / `VITE_SERVER_URL` correctly.

---

## Production Build

```bash
npm run build        # builds client into client/dist
npm run start        # starts the Express API
```

Serve `client/dist` through your web server / CDN and point `VITE_API_URL` (or `VITE_SERVER_URL`) at the deployed API. Set `CLIENT_URL` on the server to the deployed frontend origin(s) for CORS.

**Deployment checklist**

- [ ] `NODE_ENV=production`
- [ ] Strong, unique `JWT_SECRET`
- [ ] MongoDB Atlas IP allow-list configured
- [ ] `CLIENT_URL` set to the deployed frontend origin
- [ ] Persistent volume (or object storage) for `server/uploads/`
- [ ] HTTPS enabled on both frontend and API

---

## Contributing

1. Create a feature branch.
2. Keep changes focused and match the existing code style.
3. Run `npm run build` before opening a pull request.
4. Describe the user-facing change and any environment updates.

---

## License

This project is provided for educational and personal use. Add a license of your choice before distributing publicly.
