# Jago Grahak Complaint Management System

Full-stack sample covering Spring Boot 3 + MySQL backend with JWT security and React + Vite + Tailwind frontend.

## Architecture
- **Backend**: Spring Boot 3 (MVC, Security, Data JPA, Validation), ModelMapper for DTO mapping, JWT auth with refresh, MySQL with `ddl-auto=update`.
- **Frontend**: React 18 + Vite, TailwindCSS, Axios client, React Router. Voice command search and subtitle narration via Web Speech API.
- **Roles**: `USER` can register/view complaints; `ADMIN` can list, search, update status, and view analytics.

## Backend Setup
1. `cd backend`
2. Configure MySQL creds in `src/main/resources/application.properties` (default `jdbc:mysql://localhost:3306/jagograhak?...`, user `root`, password `Password123`).
3. Build & run: `mvn spring-boot:run`
4. Seeded admin user: `admin` / `admin123`

### REST API
- `POST /api/auth/register` – Register user (USER role) → `JwtResponse`
- `POST /api/auth/login` – Login → `JwtResponse`
- `POST /api/auth/refresh` – Refresh JWT using refresh token
- `POST /api/complaints/register` – Create complaint (USER/ADMIN)
- `PATCH /api/complaints/{id}/status` – Update status (ADMIN)
- `GET /api/complaints/{id}` – Get by id
- `GET /api/complaints` – List with pagination & sorting (ADMIN)
- `POST /api/complaints/search` – Advanced search by id/name/issueType/priority/status (ADMIN)
- `GET /api/analytics/counts` – Counts by status, priority, issue type (ADMIN)

### Sample JSON
```json
// register complaint
{
  "customerName": "Asha",
  "email": "asha@example.com",
  "phone": "9999999999",
  "issueType": "Billing",
  "description": "Wrong amount charged",
  "priority": "HIGH"
}
```

## Frontend Setup
1. `cd frontend`
2. Install deps: `npm install`
3. Run dev server: `npm run dev` (default http://localhost:5173)
4. Set API base in `src/api.js` if backend host differs.

### Frontend Pages & Features
- **Login / Register** with JWT storage.
- **Complaint Registration** form with validation.
- **User Dashboard**: quick complaint lookup by ID, admin analytics widget.
- **Complaint List** (ADMIN): paginated grid.
- **Complaint Details**: card view + subtitles box; narration uses Web Speech API to show progressive transcript.
- **Advanced Search**: voice commands (`search by name`, `filter by status`, `filter by priority`) trigger search automatically.
- **Responsive UI**: Tailwind card layout; simple toasts/messages.

## Notes
- Update JWT secret/rotation for production.
- CORS, logging, and rate limits can be added as needed.
- Voice features require a browser with Web Speech API support.


