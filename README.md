# SamsTrack — Frontend

A React + Vite frontend for the SamsTrack Student Attendance Management System
(Spring Boot backend on port 8091). Built to match the real `SAMSTRACK_API`
controllers exactly — every endpoint, field name, and quirk below was
verified against the backend source, not guessed.

## Prerequisites

- Node.js 18+
- The Spring Boot backend running on **port 8091**, with MySQL (`attendance` DB) reachable

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run preview
```

## ⚠️ Required — fix backend CORS first

Every controller in `SAMSTRACK_API` currently only allows the Angular dev
port:

```java
@CrossOrigin("http://localhost:4200")
```

React's dev server runs on port **3000**. Change all four controllers
(`StudentController`, `SubjectController`, `UserController`,
`AttendanceController`) to allow it, or replace all four `@CrossOrigin`
annotations with one global config:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowCredentials(true);
    }
}
```

Without this, every request from the React app will fail with a CORS error
in the browser console — this is the #1 thing people get stuck on.

## Design

No Bootstrap, no icon font — the whole UI is a from-scratch design system
themed around a physical attendance register: ink-navy sidebar, a verified
green "stamp" used for present/marked states, ruled-paper texture, and
Fraunces (display) + Inter (body) + JetBrains Mono (roll numbers/IDs). All
tokens live in `src/styles/theme.css`; component styles in
`src/styles/components.css`. Icons are a dependency-free hand-drawn set in
`src/components/Icon.jsx`.

## A real backend behavior this app already handles correctly

`POST /user/login-user` responds with **HTTP 200 and a `null` body** on a
wrong username/password — it never returns 401 or 404. `AuthContext.jsx`
checks the response payload itself (`!data || !data.username`) rather than
the status code, so wrong credentials are reported correctly instead of
silently "succeeding" with a null user.

## Folder structure

```
src/
├── components/         Icon, Loader, EmptyState, ConfirmModal, StatCard,
│                        ProtectedRoute, Layout/ (Layout, Sidebar, Navbar)
├── context/             AuthContext.jsx — session state + login/logout
├── hooks/               useAuth.js
├── pages/
│   ├── auth/            Login.jsx, Register.jsx
│   ├── Dashboard.jsx, Students.jsx, Subjects.jsx, Attendance.jsx,
│   │   AttendanceReport.jsx, Users.jsx (admin only), Profile.jsx, NotFound.jsx
├── services/            axios.js + one file per resource (studentService,
│                        subjectService, attendanceService, userService,
│                        authService) — thin wrappers, one function per endpoint
├── styles/              theme.css (tokens) + components.css
└── utils/               constants.js, helpers.js
```

## How the frontend talks to the backend

One axios instance (`src/services/axios.js`), base URL from `.env`
(`VITE_API_BASE_URL`, defaults to `http://localhost:8091`). Every service
function is a one-line wrapper around a verified backend path:

```js
export const fetchAllStudents = () => api.get('/student/get-all-students')
```

Pages call these functions with `useState` + `useEffect`, exactly the same
URLs you'd hit in Postman — no magic, no code generation.

## Default admin

There's no seeded admin account — register one from the UI (`/register`,
choose role "Admin"), or insert directly:

```sql
INSERT INTO user (username, password, first_name, last_name, email, role)
VALUES ('admin', 'admin123', 'Admin', 'User', 'admin@sams.local', 'admin');
```

Note: the backend compares passwords as plain text (no hashing) — fine for
a college project, not for anything real.
