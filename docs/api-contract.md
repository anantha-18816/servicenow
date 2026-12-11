# SmartWell API Contract (Phase 2)

Base URL: `http://localhost:8080/api`  
Content-Type: `application/json`  
Error format (all errors): `{"timestamp","status","error","message","path","details":[]}`

> Demo identity note (non-production): requests take `studentId` and staff actions optionally take `staffUserId`. No authentication/session is implemented yet.

## Health
### GET `/health`
- 200: `{"status":"UP","service":"smartwell-backend","timestamp":"..."}`

## Departments
### GET `/departments`
Returns active departments (seeded on startup).
- 200 response:
```json
[{"id":1,"name":"Academic Support","description":"...","active":true}]
```

## Support Requests (Student)
### POST `/requests`
Create a support request. Generates unique `referenceNumber` (`SWR-YYYYMMDD-######`), sets status `SUBMITTED`, `humanReviewRequired=true`.

Request:
```json
{
  "studentId": 1,
  "subject": "Need help with timetable",
  "description": "I am struggling to register for my modules and need guidance.",
  "category": "ACADEMIC",
  "priority": "MEDIUM",
  "contactPreference": "EMAIL"
}
```
Validation/notes:
- `studentId` required (must exist)
- `subject` required, max 160
- `description` required, max 4000
- `category` optional enum: `ACADEMIC|FINANCIAL|WELLBEING|ACCESSIBILITY|ACCOMMODATION|OTHER`
- `priority` optional enum: `LOW|MEDIUM|HIGH|URGENT` (default MEDIUM). Operational flag only, not clinical.
- `contactPreference` optional, max 40

Responses:
- 201: `SupportRequestResponse` (includes `updates` with initial SUBMITTED record)
- 400: validation/malformed JSON/invalid enum
- 404: student not found

### GET `/requests/{id}`
- 200: `SupportRequestResponse` (includes updates)
- 404: not found

### GET `/requests/reference/{referenceNumber}`
- 200: `SupportRequestResponse` (includes updates)
- 404: not found

### GET `/students/{studentId}/requests`
- 200: `SupportRequestResponse[]` (no embedded updates list for brevity; use detail endpoint)
- 404: student not found

## Staff
### GET `/staff/requests?status=&category=`
Optional filters: `status`, `category` (enums).
- 200: `SupportRequestResponse[]`

### PATCH `/staff/requests/{id}/assignment`
Request:
```json
{"departmentId": 1, "staffUserId": 2, "comment": "Routed to academic team"}
```
Behavior: sets `assignedDepartment`; if status is SUBMITTED/UNDER_REVIEW moves to `ASSIGNED`; records a `RequestUpdate`.
- 200: `SupportRequestResponse`
- 400: invalid body
- 404: request/department/staff not found

### PATCH `/staff/requests/{id}/status`
Request:
```json
{"status": "IN_PROGRESS", "staffUserId": 2, "comment": "Advisor reviewing"}
```
Statuses: `SUBMITTED|UNDER_REVIEW|ASSIGNED|IN_PROGRESS|RESOLVED|CANCELLED`.
- 200: `SupportRequestResponse` (includes update record)
- 400: invalid/missing status
- 404: request/staff not found

## Response shapes
### SupportRequestResponse
```json
{
  "id": 10,
  "referenceNumber": "SWR-20261211-123456",
  "studentId": 1,
  "studentName": "Demo Student",
  "subject": "...",
  "description": "...",
  "category": "ACADEMIC",
  "suggestedDepartment": {"id":1,"name":"Academic Support","description":"...","active":true},
  "assignedDepartment": null,
  "priority": "MEDIUM",
  "status": "SUBMITTED",
  "humanReviewRequired": true,
  "createdAt": "2026-12-11T04:00:00Z",
  "updatedAt": "2026-12-11T04:00:00Z",
  "updates": [
    {"id":1,"previousStatus":null,"newStatus":"SUBMITTED","comment":"Request submitted.","updatedBy":"System","createdAt":"..."}
  ]
}
```
