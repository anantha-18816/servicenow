# SmartWell - AI-Assisted Student Support Triage & Routing System

Team 71 | ServiceNow Virtual Co-Innovation Day  
Theme: **Student Triage & Routing**

SmartWell helps students submit support concerns, suggests the appropriate support category and department (rule-based, explainable), flags cases for human review, and lets staff manage and update requests. Students can track progress end-to-end.

> SmartWell is a **support-routing tool, not a medical diagnosis system**. Human staff review sensitive cases. No automated clinical decisions. Priority is an operational review flag only.

## Tech Stack
- **Frontend:** React (Vite, JavaScript), Tailwind CSS, React Router, Axios, Lucide React
- **Backend:** Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA, Validation, Maven
- **Database:** PostgreSQL (H2 for automated tests)

## Project Structure
```
smartwell/
├── frontend/                 # React + Vite app
│   └── src/{components,pages,layouts,services,context,utils}
├── backend/                  # Spring Boot app
│   └── src/main/java/com/smartwell/
│       ├── controller/       # REST endpoints
│       ├── service/          # Business logic
│       ├── repository/       # Spring Data JPA
│       ├── entity/           # JPA entities + enums
│       ├── dto/              # Request/response models
│       ├── config/           # CORS, data seeder
│       └── exception/        # Global error handling
├── docs/
│   ├── api-contract.md
│   ├── user-journey.md
│   └── IMPLEMENTATION_STATUS.md
├── .env.example
└── README.md
```

## Prerequisites
- **Node.js** 18+ (tested with v24) and npm
- **Java** 17+ (JDK; tested with JDK 25 targeting Java 17)
- **PostgreSQL** 14+ (tested with psql 18.x)
- **Maven**: not required globally — backend includes Maven Wrapper (`mvnw.cmd`)

## Local Setup

### 1. Database (PostgreSQL)
```powershell
psql -U postgres -c "CREATE DATABASE smartwell;"
```

### 2. Backend configuration (env vars)
```powershell
$env:DB_URL="jdbc:postgresql://localhost:5432/smartwell"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your_password"
$env:SERVER_PORT="8080"
$env:CORS_ALLOWED_ORIGINS="http://localhost:5173"
```
See `.env.example`. Defaults point to localhost postgres/postgres for local dev.

### 3. Run the backend
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```
Backend: `http://localhost:8080`. Health: `GET http://localhost:8080/api/health`.

### 4. Run the frontend
```powershell
cd frontend
copy .env.example .env
npm install
npm run dev
```
Frontend: `http://localhost:5173`.

## Build / Test Commands
```powershell
# Backend tests (H2, no PostgreSQL required)
cd backend; .\mvnw.cmd test

# Backend package
cd backend; .\mvnw.cmd -DskipTests package

# Frontend build
cd frontend; npm run build
```

## Implemented API (Phase 2)
Base: `http://localhost:8080/api` (see `docs/api-contract.md` for full details)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/departments` | List active departments |
| POST | `/requests` | Create support request (returns reference + SUBMITTED) |
| GET | `/requests/{id}` | Get request by id (includes updates) |
| GET | `/requests/reference/{referenceNumber}` | Get request by reference |
| GET | `/students/{studentId}/requests` | Student request history |
| GET | `/staff/requests?status=&category=` | Staff queue (optional filters) |
| PATCH | `/staff/requests/{id}/assignment` | Assign department (records update) |
| PATCH | `/staff/requests/{id}/status` | Update status (records update) |

### Postman quick examples
```http
POST http://localhost:8080/api/requests
Content-Type: application/json

{
  "studentId": 1,
  "subject": "Need help with module registration",
  "description": "I missed the registration window and need guidance on options.",
  "category": "ACADEMIC",
  "priority": "MEDIUM"
}
```

```http
PATCH http://localhost:8080/api/staff/requests/1/assignment
Content-Type: application/json

{"departmentId": 1, "staffUserId": 2, "comment": "Routed to academic team"}
```

```http
PATCH http://localhost:8080/api/staff/requests/1/status
Content-Type: application/json

{"status": "IN_PROGRESS", "staffUserId": 2, "comment": "Advisor reviewing"}
```

> Demo identity: `studentId` / `staffUserId` are passed explicitly (no auth yet). Seeder creates demo users (IDs assigned by DB): student.demo@smartwell.edu (STUDENT), staff.demo@smartwell.edu (STAFF).

## Notes
- No secrets committed. Use environment variables / local `.env` files (gitignored).
- Synthetic demo data only; no real student personal/medical information.
- Triage is rule-based/explainable (Phase 3); currently requests default to `humanReviewRequired=true` until triage evaluates.
- PostgreSQL integration is configured via env vars/JPA; automated tests run against H2. Live Postgres verification requires a running local Postgres instance.
GitHub Pages deployment setup
