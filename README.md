# SkillSwap

**Learn together. Share knowledge. Grow together.**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)
![Status](https://img.shields.io/badge/Status-Early%20development-orange)

SkillSwap is a university-centric, open-source web application for peer-to-peer learning, skill exchange, and academic resource sharing. It brings student profiles, skill discovery, exchange requests, and a Knowledge Hub together in one MERN-stack platform.

## Why SkillSwap?

University students have complementary academic, technical, and creative skills, but finding peers who can teach a particular skill or share relevant learning material is not always straightforward. SkillSwap explores a collaborative alternative: students can discover each other's skills, request an exchange, and share educational resources in a single space.

For example, a student who knows web development might connect with someone learning frontend development who can share their knowledge of machine learning.

## Project status and branches

This is an early-stage collaborative academic project, not a production service. The integrated implementation is available on the [`develop` branch](https://github.com/Preksha-shah01/SkillSwap/tree/develop). Use `develop` for current development and open feature pull requests against that branch. Changes intended for `main` should be reviewed and tested first.

No public hosted demo, production release, or adoption statistics are claimed here.

## Interface preview

These screenshots show the public pages in a local preview. The student, exchange and hour counts on the landing page are illustrative. They do not represent measured usage.

![SkillSwap landing page with links to sign in and create an account](landing.png)

<details>
<summary>View registration and login forms</summary>

### Create an account

![Student registration with college email, department and semester fields](registration.png)

### Sign in

![Login form with college email, password and Google sign-in options](login.png)

</details>

## Current application features

| Module | Functionality |
| --- | --- |
| Authentication | Register, sign in with email/password or Google, and access authenticated functionality through JWT-based backend authentication. |
| Student dashboard | Navigate between the main application modules from a central workspace. |
| Profile and skills | Manage student profile and skill information. |
| Skill Exchange | Browse skills, create exchange requests, and manage incoming and outgoing requests. |
| Swap Workspace | Access and manage skill exchange activities. |
| Knowledge Hub | Browse, search, filter, and paginate shared academic resources; view resource details and download uploaded files or open external resource links. |
| Resource upload | Upload supported documents with server-side validation and a 10 MiB size limit. |

Supported Knowledge Hub categories include Notes, PPTs, Assignments, PYQs (previous year questions), and Project Reports. Supported upload formats are PDF, DOC, DOCX, PPT, and PPTX.

## Architecture

```mermaid
flowchart TD
    User[Student] --> Client[React and Vite client]
    Client --> API[Express REST API]
    Client --> Firebase[Firebase Google sign-in]
    Firebase --> API
    API --> Auth[JWT and Firebase Admin authentication]
    API --> Skills[Skills and exchanges]
    API --> Hub[Knowledge Hub]
    Auth --> DB[(MongoDB)]
    Skills --> DB
    Hub --> DB
    Hub --> Files[Local uploaded files]
```

Frontend and backend responsibilities are separated. MongoDB stores application records and resource metadata; the current local upload workflow stores uploaded files on the server filesystem. Firebase supports Google sign-in, while the application issues JWTs for authenticated backend workflows.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, Firebase Authentication, Firebase Admin SDK, bcryptjs |
| File uploads | Multer, file-type |
| Development tooling | npm, Git, GitHub, ESLint, Nodemon |

## Repository structure

```text
SkillSwap/
├── client/                  # React and Vite application
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx           # Client routes
│   │   ├── api.js            # API requests
│   │   ├── firebase.js       # Firebase client configuration
│   │   ├── skillApi.js       # Skill exchange API integration
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                  # Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── .env.example
│   ├── app.js                # Express application and routes
│   ├── server.js             # Database connection and server startup
│   └── package.json
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── README.md
```

## Getting started

### Prerequisites

- Git
- Node.js 24 LTS or another version compatible with the locked dependencies
- npm
- MongoDB Atlas or a MongoDB instance you are authorized to use
- A Firebase project with Google authentication enabled and its own web app and service account configuration

### 1. Clone the integrated development branch

```bash
 git clone --branch develop https://github.com/Preksha-shah01/SkillSwap.git
 cd SkillSwap
```

### 2. Install backend dependencies

From the repository root:

```bash
cd server
npm ci
```

Copy the provided environment template to `server/.env`:

```bash
# macOS / Linux
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

Set your own values in `.env`:

```dotenv
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_signing_secret
JWT_EXPIRES_IN=7d
FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json
```

| Variable | Purpose |
| --- | --- |
| `PORT` | Local API server port (default 5000). |
| `MONGO_URI` | Connection string for your MongoDB database. |
| `JWT_SECRET` | Secret for signing application JWTs. Use a long, randomly generated value. |
| `JWT_EXPIRES_IN` | Token expiry duration. |
| `FIREBASE_SERVICE_ACCOUNT_PATH` | Local path to a Firebase Admin service-account JSON file, relative to the server working directory for the example above. |

Obtain the service account securely from your Firebase project administrator. Do not use the project author's credentials or commit your `.env`, private key, or credential JSON.

### 3. Start the backend

In the `server` directory:

```bash
npm run dev
```

For a normal non-watch run, use `npm start`.

The default local API address is `http://localhost:5000`. Open [the health endpoint](http://localhost:5000/api/health) to verify that the API responds. A working MongoDB connection is required for startup.

### 4. Configure and start the frontend

Open another terminal at the repository root:

```bash
cd client
npm ci
```

Configure `client/src/firebase.js` with the web configuration for your own Firebase project. Enable Google authentication and configure allowed domains in that project. The frontend web configuration must refer to the same Firebase project as the backend service account.

The existing client API helpers target `http://localhost:5000/api`. If the backend is run on another port or host, adjust the API base addresses in `client/src/api.js` and `client/src/skillApi.js` accordingly.

```bash
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/register` | Register an account |
| `/login` | Sign in |
| `/dashboard` | Student dashboard |
| `/profile-skills` | Manage profile and skills |
| `/skill-exchange` | Discover and exchange skills |
| `/swap-workspace` | Manage exchange activity |
| `/knowledge-hub` | Find academic resources |
| `/upload` | Upload a resource |
| `/note/:id` | Resource details |

## REST API reference

All routes below are relative to the local API host. Protected endpoints expect an application JWT using `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register an account |
| POST | `/api/auth/login` | Email/password login |
| POST | `/api/auth/google` | Google sign-in integration |
| GET | `/api/auth/me` | Retrieve authenticated user |
| GET | `/api/skills` | List skills |
| POST | `/api/skills` | Create a skill |
| PATCH | `/api/skills/:id` | Update a skill |
| PATCH | `/api/skills/:id/deactivate` | Deactivate a skill |
| GET | `/api/exchanges` | List exchange requests |
| POST | `/api/exchanges` | Create an exchange request |
| PATCH | `/api/exchanges/:id/accept` | Accept an exchange |
| PATCH | `/api/exchanges/:id/reject` | Reject an exchange |
| PATCH | `/api/exchanges/:id/cancel` | Cancel an exchange |
| GET | `/api/resources` | List and search resources |
| GET | `/api/resources/:id` | Retrieve resource details |
| GET | `/api/resources/:id/download` | Download a resource file |
| POST | `/api/resources/upload` | Upload a resource file |
| POST | `/api/resources` | Create a URL-based resource |
| PATCH | `/api/resources/:id` | Update a resource |
| DELETE | `/api/resources/:id` | Delete a resource |

Resource modifications and exchange operations require authentication and appropriate permissions. See the Express route files for request payloads and implementation details.

## Testing and development checks

From the `client` directory:

```bash
npm run build
npm run lint
```

The build writes output to `client/dist/`. It verifies frontend compilation, not production readiness or security.

Before proposing a release, manually verify:

- [ ] Account registration, email/password sign-in, and Google sign-in
- [ ] Protected navigation and sign-out
- [ ] Profile and skill management
- [ ] Skill discovery and exchange request lifecycle
- [ ] Knowledge Hub search, category filtering, and resource details
- [ ] Valid upload, rejected unsupported/oversized upload, and download
- [ ] Authorization when editing or deleting another user's resources
- [ ] Responsive layouts and keyboard accessibility
- [ ] Frontend build and lint on a clean checkout

Testing against a real Firebase project and database is the responsibility of contributors using their own authorized test environment. Repeatable automated tests and CI are planned, not completed.

## Roadmap

Potential enhancements include:

- [ ] Automated unit, integration, and end-to-end tests
- [ ] Continuous integration and deployment checks
- [ ] Improved accessibility and responsive layouts
- [ ] Better skill discovery and matching
- [ ] Notifications for exchange requests
- [ ] Resource ratings and reviews
- [ ] AI-assisted skill and learning recommendations
- [ ] Cloud file storage and safer deployment configuration

These are proposed enhancements, not commitments or existing features.

## Contributing

Bug reports, documentation improvements, and focused pull requests are welcome. Please review [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Use the [GitHub Issues tracker](https://github.com/Preksha-shah01/SkillSwap/issues) for non-sensitive bugs and feature suggestions, and the [security guidance](SECURITY.md) for potential vulnerabilities.

SkillSwap was developed as a collaborative academic project by four students. Repository owner: [Preksha Shah](https://github.com/Preksha-shah01). Refer to the repository commit history for verified contributions.

## License

The repository is distributed under the [MIT License](LICENSE).
