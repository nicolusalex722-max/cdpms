# CDPMS Backend Architecture Blueprint

**Career Development and Performance Management System (CDPMS)**  
Backend Technical Design Document  
Version: 1.0  
Status: Design Phase — Pre-Implementation  
Date: December 2026

---

## Table of Contents

1. [Project Overview](#chapter-1-project-overview)
2. [Development Strategy](#chapter-2-development-strategy)
3. [System Modules](#chapter-3-system-modules)
4. [Database Design Principles](#chapter-4-database-design-principles)
5. [Database Implementation Order](#chapter-5-database-implementation-order)
6. [Detailed Table Documentation](#chapter-6-detailed-table-documentation)
7. [Entity Relationship Diagram (ERD)](#chapter-7-entity-relationship-diagram-erd)
8. [Module Workflows](#chapter-8-module-workflows)
9. [Authentication & Authorization](#chapter-9-authentication--authorization)
10. [API Blueprint](#chapter-10-api-blueprint)
11. [Drizzle ORM Design](#chapter-11-drizzle-orm-design)
12. [PostgreSQL Schema Plan](#chapter-12-postgresql-schema-plan)
13. [Backend Folder Structure](#chapter-13-backend-folder-structure)
14. [Backend Development Roadmap](#chapter-14-backend-development-roadmap)
15. [Best Practices](#chapter-15-best-practices)
16. [Conclusion](#chapter-16-conclusion)

---

# Chapter 1 — Project Overview

## 1.1 What is CDPMS?

CDPMS (Career Development and Performance Management System) is a web-based application designed to manage the planning, assignment, tracking, and evaluation of performance goals for Community Development Officers and related staff within a government or organizational setting. The system enables structured goal setting, quarterly activity reporting, evidence submission, supervisory review and approval, performance calculation, and reporting.

## 1.2 Purpose of the System

The primary purpose of CDPMS is to:

- **Standardize goal setting** across departments with clear annual targets and quarterly breakdowns
- **Track officer performance** through quarterly activity submissions with supporting evidence
- **Enable supervisory oversight** through a structured review and approval workflow
- **Generate performance reports** for quarterly, annual, and departmental reviews
- **Provide role-based access control** to ensure data integrity and appropriate permissions
- **Maintain audit trails** for all changes to goals, activities, approvals, and user records

## 1.3 Overall Backend Architecture

The CDPMS backend follows a **modular, layered architecture** designed for maintainability, scalability, and security:

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Layer (Next.js)                 │
│              (React Server Components + API Routes)         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Layer (Next.js Route Handlers)       │
│              /api/v1/{module} — RESTful Endpoints           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Service Layer (Business Logic)           │
│              Validation, Workflow Rules, Transactions       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Access Layer (Drizzle ORM)          │
│              Type-safe queries, migrations, relations       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Database Layer (PostgreSQL)              │
│              Relational tables, indexes, constraints        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Auth Layer (Supabase Auth)               │
│              Authentication, Sessions, JWT Management       │
└─────────────────────────────────────────────────────────────┘
```

### Architectural Principles

- **Separation of Concerns**: Each layer has a distinct responsibility
- **Type Safety**: End-to-end TypeScript from database to frontend
- **RESTful Design**: Resource-oriented API endpoints with standard HTTP methods
- **Role-Based Access Control (RBAC)**: Permissions checked at the API layer
- **Auditability**: All data-modifying operations create audit records
- **Soft Deletes**: Records are marked deleted rather than physically removed

## 1.4 Technology Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js** | Full-stack React framework with API routes | 14+ (App Router) |
| **PostgreSQL** | Relational database for all application data | 15+ |
| **Drizzle ORM** | Type-safe ORM for database queries and schema | Latest |
| **Supabase** | Authentication, user management, and session handling | Latest |
| **TypeScript** | Type-safe language for all backend code | 5+ |

### Why This Stack?

- **Next.js App Router**: Enables server-side rendering, API routes, and seamless frontend-backend integration in a single codebase
- **PostgreSQL**: Robust, open-source relational database with excellent support for JSONB, indexing, and transactions
- **Drizzle ORM**: Lightweight, type-safe ORM that generates SQL migrations and provides excellent TypeScript inference
- **Supabase Auth**: Production-ready authentication with JWT, OAuth, email/password, and session management
- **TypeScript**: Ensures type safety across the entire stack, reducing runtime errors

---

# Chapter 2 — Development Strategy

## 2.1 Why Design Before Implementation?

Designing the backend before writing implementation code provides critical benefits:

1. **Data Integrity**: A well-designed schema prevents data inconsistencies that are costly to fix later
2. **API Consistency**: Defining endpoints upfront ensures frontend and backend teams can work in parallel
3. **Reduced Rework**: Architectural decisions made early prevent expensive refactoring during implementation
4. **Team Alignment**: All stakeholders (developers, product, QA) share a common understanding of the system
5. **Security by Design**: Authentication, authorization, and audit requirements are baked into the design
6. **Testability**: Clear module boundaries and API contracts make unit and integration testing straightforward

## 2.2 Recommended Development Order

The backend should be implemented in the following order:

| Phase | Focus | Key Deliverables |
|-------|-------|-----------------|
| **Phase 1** | Foundation | Database setup, Drizzle schema, auth integration, core tables (roles, permissions, users) |
| **Phase 2** | Core Business Logic | Goals, goal assignments, activities, activity evidence |
| **Phase 3** | Review & Approval | Approvals workflow, notifications |
| **Phase 4** | Analytics & Reporting | Performance calculations, reports, export |
| **Phase 5** | Settings & Polish | Settings module, audit logging, optimization, testing |

Each phase builds on the previous one, ensuring that dependencies are in place before new features are developed.

---

# Chapter 3 — System Modules

CDPMS consists of the following frontend modules, each with specific backend responsibilities:

## 3.1 Dashboard

**Purpose**: Provides an overview of key metrics, upcoming deadlines, recent activities, and performance summaries.

**Backend Responsibilities**:
- Aggregate statistics from goals, activities, approvals, and performance tables
- Serve dashboard widgets (stat cards, charts, deadline alerts)
- Filter data by user role and department
- Cache frequently accessed dashboard queries

## 3.2 Users

**Purpose**: Manages user accounts, profiles, roles, and department assignments.

**Backend Responsibilities**:
- CRUD operations for user records
- Password reset and account status management
- User-role assignment
- Department-based filtering
- Profile picture and personal information management

## 3.3 Roles & Permissions

**Purpose**: Defines system roles and the permissions granted to each role.

**Backend Responsibilities**:
- CRUD operations for roles and permissions
- Role-permission mapping (many-to-many)
- Permission checking middleware
- Built-in vs. custom role distinction
- Permission inheritance rules (e.g., View is required for other actions)

## 3.4 Goals

**Purpose**: Defines annual performance goals with quarterly targets.

**Backend Responsibilities**:
- CRUD operations for goals
- Fiscal year management
- Annual target and quarterly target breakdown
- Goal status tracking (not-started, in-progress, completed, overdue)
- Goal history/audit trail

## 3.5 Goal Assignment

**Purpose**: Assigns goals to specific officers with deadlines, priorities, and targets.

**Backend Responsibilities**:
- Create goal-officer assignments
- Track assignment status (assigned, in-progress, completed, overdue)
- Manage assignment priority and deadlines
- Track assignment progress (derived from activity submissions)
- Assignment history tracking

## 3.6 Activities

**Purpose**: Records quarterly activity reports against assigned goals.

**Backend Responsibilities**:
- Create activity reports (one per goal per quarter per officer)
- Track activity status (Draft, Submitted, Approved, Rejected, Returned)
- Store activity details (quantity, description, achievements, challenges, remarks)
- Enforce "one report per goal per quarter" rule
- Track editability (only Draft and Returned can be edited)

## 3.7 Activity Evidence

**Purpose**: Stores supporting files (images, documents, archives) for activity submissions.

**Backend Responsibilities**:
- File metadata storage (name, size, type, kind)
- Link evidence to activities
- File kind classification (image, document, archive, other)
- Storage URL management (Supabase Storage or similar)
- Evidence gallery and list views

## 3.8 Approvals

**Purpose**: Manages the supervisory review and approval of submitted activities.

**Backend Responsibilities**:
- Review submitted activities (approve, return, reject)
- Store reviewer comments and decisions
- Track approval status transitions
- Prevent self-review (supervisors cannot approve their own submissions)
- Approval history tracking

## 3.9 Notifications

**Purpose**: Sends and manages system notifications to users.

**Backend Responsibilities**:
- Create notifications for various events (goal assigned, approval request, deadline, etc.)
- Track notification status (Unread, Read, Archived)
- Notification priority levels
- Module-based categorization
- Real-time and email notification delivery

## 3.10 Reports

**Purpose**: Generates and exports performance reports.

**Backend Responsibilities**:
- Report generation (Quarterly, Annual, Performance, Department)
- Report status tracking (Pending, Completed, Archived)
- Export format support (PDF, Excel, CSV, Print)
- Report history and audit trail
- Scheduled report generation

## 3.11 Performance

**Purpose**: Calculates and displays officer performance scores and rankings.

**Backend Responsibilities**:
- Performance score calculation (derived from approved activities)
- Performance rating (Outstanding, Excellent, Good, Needs Improvement)
- Officer ranking by department
- Quarter-by-quarter progress tracking
- Trend analysis

## 3.12 Settings

**Purpose**: Manages system-wide configuration and user preferences.

**Backend Responsibilities**:
- System configuration storage
- User preferences (theme, language, notifications)
- Fiscal year configuration
- System maintenance settings

---

# Chapter 4 — Database Design Principles

## 4.1 Primary Keys

Every table uses a **UUID (Universally Unique Identifier)** as its primary key.

**Rationale**:
- UUIDs are globally unique, preventing ID collisions across systems
- They can be generated client-side without database round-trips
- They do not reveal record counts or insertion order (security benefit)
- They work well in distributed systems

**CDPMS Example**: `users.id = '550e8400-e29b-41d4-a716-446655440000'`

## 4.2 Foreign Keys

Foreign keys enforce referential integrity between tables. Every relationship is explicitly defined with `ON DELETE` and `ON UPDATE` actions.

**CDPMS Example**: `goal_assignments.goal_id` references `goals.id` with `ON DELETE CASCADE` (if a goal is deleted, its assignments are also deleted).

## 4.3 Relationship Types

### One-to-One (1:1)
**Example**: User ↔ User Profile (extended profile information)
- One user has exactly one profile record
- Implemented via shared primary key or unique foreign key

### One-to-Many (1:N)
**Example**: Role → Users (one role can be assigned to many users)
- One role can have many users
- Each user belongs to exactly one role
- Implemented via foreign key on the "many" side

**Example**: Goal → Goal Assignments (one goal can be assigned to many officers)
- One goal can have many assignments
- Each assignment belongs to exactly one goal

### Many-to-Many (N:M)
**Example**: Role ↔ Permissions (one role has many permissions, one permission belongs to many roles)
- Implemented via a junction table (`role_permissions`)
- Each row represents one role-permission pairing

## 4.4 Normalization

CDPMS follows **Third Normal Form (3NF)**:

1. **1NF**: Atomic values, no repeating groups
2. **2NF**: No partial dependencies on composite primary keys
3. **3NF**: No transitive dependencies (non-key columns depend only on the primary key)

**Example**: Instead of storing department name in the users table, we reference a departments table (or store as a string if departments are static). User role is stored as a foreign key to the roles table rather than duplicating role details.

## 4.5 Audit Fields

Every table includes the following audit fields:

| Field | Type | Description |
|-------|------|-------------|
| `created_at` | `TIMESTAMPTZ` | When the record was created |
| `updated_at` | `TIMESTAMPTZ` | When the record was last modified |
| `created_by` | `UUID` | User who created the record (references users.id) |
| `updated_by` | `UUID` | User who last modified the record (references users.id) |

These fields are automatically managed by the service layer and never set directly by API clients.

## 4.6 Soft Deletes

Records are not physically deleted from the database. Instead, a `deleted_at` timestamp is set.

| Field | Type | Description |
|-------|------|-------------|
| `deleted_at` | `TIMESTAMPTZ` | NULL if active; timestamp when soft-deleted |

**Benefits**:
- Data recovery is possible
- Referential integrity is maintained
- Audit trails remain intact
- Historical reports can reference soft-deleted records

All queries must filter `WHERE deleted_at IS NULL` unless explicitly querying deleted records.

## 4.7 Constraints

### Constraints Used in CDPMS:

| Constraint Type | Purpose | CDPMS Example |
|----------------|---------|---------------|
| `NOT NULL` | Ensures required fields are always populated | `users.email NOT NULL` |
| `UNIQUE` | Prevents duplicate values | `users.employee_id UNIQUE` |
| `CHECK` | Validates data at the database level | `activities.quantity >= 0` |
| `DEFAULT` | Provides default values | `activities.status DEFAULT 'Draft'` |
| `FOREIGN KEY` | Enforces referential integrity | `goal_assignments.officer_id → users.id` |
| `PRIMARY KEY` | Uniquely identifies each row | `roles.id PRIMARY KEY` |

## 4.8 Indexing

Indexes improve query performance on frequently filtered or joined columns.

**Suggested Indexes**:

| Table | Column(s) | Index Type | Reason |
|-------|-----------|------------|--------|
| `users` | `email` | Unique | Login lookups |
| `users` | `role_id` | B-Tree | Role-based filtering |
| `users` | `department` | B-Tree | Department-based filtering |
| `goals` | `fiscal_year` | B-Tree | Fiscal year queries |
| `goals` | `status` | B-Tree | Status-based filtering |
| `goal_assignments` | `goal_id` | B-Tree | Join with goals |
| `goal_assignments` | `officer_id` | B-Tree | Join with users |
| `activities` | `goal_id` | B-Tree | Join with goals |
| `activities` | `assignment_id` | B-Tree | Join with assignments |
| `activities` | `status` | B-Tree | Status-based filtering |
| `activities` | `quarter` | B-Tree | Quarter-based filtering |
| `activity_evidence` | `activity_id` | B-Tree | Join with activities |
| `approvals` | `activity_id` | Unique | One approval per activity |
| `notifications` | `user_id` | B-Tree | User-specific notifications |
| `notifications` | `status` | B-Tree | Unread/Read filtering |
| `notifications` | `created_at` | B-Tree | Recent notifications first |

Composite indexes should be considered for common query patterns (e.g., `activities(goal_id, quarter)`).

---

# Chapter 5 — Database Implementation Order

Tables must be created in the following order to respect foreign key dependencies:

## 5.1 Implementation Order

| Order | Table | Dependencies | Reason |
|-------|-------|-------------|--------|
| 1 | `roles` | None | Foundation for RBAC; users and role_permissions depend on this |
| 2 | `permissions` | None | Foundation for RBAC; role_permissions depend on this |
| 3 | `role_permissions` | `roles`, `permissions` | Junction table; requires both parent tables |
| 4 | `users` | `roles` | Users reference their role; must exist before goals/assignments |
| 5 | `goals` | None | Core planning entity; assignments and activities depend on this |
| 6 | `goal_assignments` | `goals`, `users` | Links goals to officers; activities depend on this |
| 7 | `activities` | `goals`, `goal_assignments`, `users` | Activity reports reference goals, assignments, and authors |
| 8 | `activity_evidence` | `activities` | Evidence files reference activities |
| 9 | `approvals` | `activities`, `users` | Approvals reference activities and reviewers |
| 10 | `notifications` | `users` | Notifications reference users |

## 5.2 Dependency Explanation

1. **Roles** — No dependencies. Must exist first because every user has a role, and role_permissions references roles.

2. **Permissions** — No dependencies. Must exist first because role_permissions references permissions.

3. **Role Permissions** — Depends on `roles` and `permissions`. This junction table enables many-to-many relationships between roles and permissions.

4. **Users** — Depends on `roles`. Each user is assigned exactly one role. Users must exist before goals can be assigned to them.

5. **Goals** — No dependencies. Goals are the core planning entity. Goal assignments and activities reference goals.

6. **Goal Assignments** — Depends on `goals` and `users`. Assignments link a goal to a specific officer. Activities reference assignments.

7. **Activities** — Depends on `goals`, `goal_assignments`, and `users`. Activity reports are created against goals, linked to assignments, and authored by users.

8. **Activity Evidence** — Depends on `activities`. Evidence files support specific activity submissions.

9. **Approvals** — Depends on `activities` and `users`. Approvals review activities and are performed by users (supervisors/administrators).

10. **Notifications** — Depends on `users`. Notifications are sent to specific users.

---

# Chapter 6 — Detailed Table Documentation

## 6.1 Table: roles

**Purpose**: Defines system roles (Administrator, Supervisor, Community Development Officer, Data Entry Officer, Viewer) and their metadata.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `name` | `VARCHAR(100)` | NO | | Role name (e.g., "Administrator") |
| `description` | `TEXT` | YES | | Human-readable description |
| `built_in` | `BOOLEAN` | NO | `false` | Whether this is a system-built role |
| `status` | `VARCHAR(20)` | NO | `'Active'` | Active or Inactive |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `created_by` | `UUID` | YES | | References users.id |
| `updated_by` | `UUID` | YES | | References users.id |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**: `created_by → users.id`, `updated_by → users.id`

**Constraints**:
- `name` must be unique
- `status` must be 'Active' or 'Inactive'
- Built-in roles cannot be deleted (enforced at application layer)

**Relationships**:
- One-to-Many: roles → users (a role can have many users)
- Many-to-Many: roles ↔ permissions (via role_permissions)

**Suggested Indexes**:
- `roles(name)` — Unique, for role lookups
- `roles(status)` — For filtering active/inactive roles

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Administrator",
  "description": "Full system access including user management",
  "built_in": true,
  "status": "Active",
  "created_at": "2026-01-01T00:00:00Z",
  "updated_at": "2026-01-01T00:00:00Z",
  "created_by": null,
  "updated_by": null,
  "deleted_at": null
}
```

---

## 6.2 Table: permissions

**Purpose**: Defines individual permissions that can be granted to roles (e.g., "activities.submit", "approvals.approve").

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `key` | `VARCHAR(100)` | NO | | Permission key (e.g., "activities.submit") |
| `module` | `VARCHAR(50)` | NO | | Module ID (e.g., "activities") |
| `action` | `VARCHAR(50)` | NO | | Action (e.g., "submit") |
| `description` | `TEXT` | YES | | Human-readable description |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**: None

**Constraints**:
- `key` must be unique
- Combination of `module` + `action` must be unique

**Relationships**:
- Many-to-Many: permissions ↔ roles (via role_permissions)

**Suggested Indexes**:
- `permissions(key)` — Unique, for permission lookups
- `permissions(module)` — For module-based queries

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440002",
  "key": "activities.submit",
  "module": "activities",
  "action": "submit",
  "description": "Submit activity reports for review",
  "created_at": "2026-01-01T00:00:00Z",
  "updated_at": "2026-01-01T00:00:00Z",
  "deleted_at": null
}
```

---

## 6.3 Table: role_permissions

**Purpose**: Junction table mapping roles to their granted permissions (many-to-many relationship).

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `role_id` | `UUID` | NO | | References roles.id |
| `permission_id` | `UUID` | NO | | References permissions.id |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `created_by` | `UUID` | YES | | References users.id |

**Primary Key**: `id`

**Foreign Keys**:
- `role_id → roles.id` (ON DELETE CASCADE)
- `permission_id → permissions.id` (ON DELETE CASCADE)
- `created_by → users.id`

**Constraints**:
- Combination of `role_id` + `permission_id` must be unique

**Relationships**:
- Many-to-One: role_permissions → roles
- Many-to-One: role_permissions → permissions

**Suggested Indexes**:
- `role_permissions(role_id)` — For looking up permissions by role
- `role_permissions(permission_id)` — For looking up roles by permission
- `role_permissions(role_id, permission_id)` — Unique composite

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440003",
  "role_id": "550e8400-e29b-41d4-a716-446655440001",
  "permission_id": "550e8400-e29b-41d4-a716-446655440002",
  "created_at": "2026-01-01T00:00:00Z",
  "created_by": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## 6.4 Table: users

**Purpose**: Stores user account information including authentication details, profile, role, and employment data.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `supabase_auth_id` | `UUID` | NO | | References Supabase auth.users.id |
| `employee_id` | `VARCHAR(50)` | NO | | Unique employee identifier |
| `first_name` | `VARCHAR(100)` | NO | | User's first name |
| `last_name` | `VARCHAR(100)` | NO | | User's last name |
| `email` | `VARCHAR(255)` | NO | | User's email address |
| `phone` | `VARCHAR(20)` | YES | | User's phone number |
| `role_id` | `UUID` | NO | | References roles.id |
| `department` | `VARCHAR(100)` | NO | | Department (e.g., "Community Development") |
| `position` | `VARCHAR(100)` | YES | | Job position/title |
| `office` | `VARCHAR(100)` | YES | | Office location |
| `status` | `VARCHAR(20)` | NO | `'Active'` | Active, Inactive, Suspended, Pending |
| `date_joined` | `DATE` | NO | | Date the user joined |
| `last_login` | `TIMESTAMPTZ` | YES | | Last login timestamp |
| `password_hash` | `VARCHAR(255)` | YES | | Hashed password (if not using Supabase auth) |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `created_by` | `UUID` | YES | | References users.id |
| `updated_by` | `UUID` | YES | | References users.id |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `role_id → roles.id`
- `created_by → users.id`
- `updated_by → users.id`

**Constraints**:
- `email` must be unique
- `employee_id` must be unique
- `supabase_auth_id` must be unique
- `status` must be one of: 'Active', 'Inactive', 'Suspended', 'Pending'

**Relationships**:
- Many-to-One: users → roles (a user has one role)
- One-to-Many: users → goal_assignments (a user can have many assignments as officer)
- One-to-Many: users → activities (a user can author many activities)
- One-to-Many: users → approvals (a user can review many activities as supervisor)
- One-to-Many: users → notifications (a user can receive many notifications)

**Suggested Indexes**:
- `users(email)` — Unique, for login lookups
- `users(employee_id)` — Unique, for employee lookups
- `users(role_id)` — For role-based filtering
- `users(department)` — For department-based filtering
- `users(status)` — For status-based filtering
- `users(supabase_auth_id)` — Unique, for auth integration

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "supabase_auth_id": "11111111-1111-1111-1111-111111111111",
  "employee_id": "EMP-001",
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@cdpms.gov",
  "phone": "+255712345678",
  "role_id": "550e8400-e29b-41d4-a716-446655440003",
  "department": "Community Development",
  "position": "Community Development Officer",
  "office": "Regional Office A",
  "status": "Active",
  "date_joined": "2025-01-15",
  "last_login": "2026-12-15T08:30:00Z",
  "created_at": "2025-01-15T09:00:00Z",
  "updated_at": "2026-12-15T08:30:00Z",
  "created_by": null,
  "updated_by": null,
  "deleted_at": null
}
```

---

## 6.5 Table: goals

**Purpose**: Stores annual performance goals with fiscal year, annual target, and quarterly breakdown.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `title` | `VARCHAR(255)` | NO | | Goal title |
| `fiscal_year` | `VARCHAR(20)` | NO | | Fiscal year (e.g., "2025/2026") |
| `annual_target` | `INTEGER` | NO | | Annual target value |
| `quarter` | `INTEGER` | NO | | Current reporting quarter (1-4) |
| `progress` | `NUMERIC(5,2)` | NO | `0` | Overall progress percentage (0-100) |
| `status` | `VARCHAR(20)` | NO | `'not-started'` | Goal status |
| `remarks` | `TEXT` | YES | | Additional remarks |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `created_by` | `UUID` | YES | | References users.id |
| `updated_by` | `UUID` | YES | | References users.id |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `created_by → users.id`
- `updated_by → users.id`

**Constraints**:
- `quarter` must be between 1 and 4
- `annual_target` must be >= 0
- `progress` must be between 0 and 100
- `status` must be one of: 'not-started', 'in-progress', 'completed', 'overdue'

**Relationships**:
- One-to-Many: goals → goal_assignments (a goal can be assigned to many officers)
- One-to-Many: goals → activities (a goal can have many activity reports)
- One-to-Many: goals → performance (derived performance records)

**Suggested Indexes**:
- `goals(fiscal_year)` — For fiscal year queries
- `goals(status)` — For status-based filtering
- `goals(created_by)` — For user-specific goals

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440004",
  "title": "Improve community health outreach",
  "fiscal_year": "2025/2026",
  "annual_target": 1000,
  "quarter": 2,
  "progress": 45.50,
  "status": "in-progress",
  "remarks": "Focus on rural communities",
  "created_at": "2025-07-01T00:00:00Z",
  "updated_at": "2026-10-15T10:30:00Z",
  "created_by": "550e8400-e29b-41d4-a716-446655440000",
  "updated_by": "550e8400-e29b-41d4-a716-446655440000",
  "deleted_at": null
}
```

---

## 6.6 Table: goal_assignments

**Purpose**: Assigns goals to specific officers with targets, deadlines, priorities, and tracking.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `goal_id` | `UUID` | NO | | References goals.id |
| `officer_id` | `UUID` | NO | | References users.id (the assigned officer) |
| `assigned_by` | `UUID` | NO | | References users.id (supervisor who made assignment) |
| `target` | `INTEGER` | NO | | Target value for this assignment |
| `start_date` | `DATE` | NO | | Assignment start date |
| `deadline` | `DATE` | NO | | Assignment deadline |
| `priority` | `VARCHAR(20)` | NO | `'Medium'` | High, Medium, or Low |
| `status` | `VARCHAR(20)` | NO | `'assigned'` | assigned, in-progress, completed, overdue |
| `progress` | `NUMERIC(5,2)` | NO | `0` | Assignment progress percentage (0-100) |
| `notes` | `TEXT` | YES | | Additional notes |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `created_by` | `UUID` | YES | | References users.id |
| `updated_by` | `UUID` | YES | | References users.id |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `goal_id → goals.id` (ON DELETE CASCADE)
- `officer_id → users.id`
- `assigned_by → users.id`
- `created_by → users.id`
- `updated_by → users.id`

**Constraints**:
- `priority` must be one of: 'High', 'Medium', 'Low'
- `status` must be one of: 'assigned', 'in-progress', 'completed', 'overdue'
- `progress` must be between 0 and 100
- `deadline` must be >= `start_date`

**Relationships**:
- Many-to-One: goal_assignments → goals
- Many-to-One: goal_assignments → users (officer)
- Many-to-One: goal_assignments → users (assigned_by)
- One-to-Many: goal_assignments → activities (an assignment can have many activities)

**Suggested Indexes**:
- `goal_assignments(goal_id)` — For joining with goals
- `goal_assignments(officer_id)` — For officer-specific assignments
- `goal_assignments(status)` — For status-based filtering
- `goal_assignments(deadline)` — For deadline-based queries

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440005",
  "goal_id": "550e8400-e29b-41d4-a716-446655440004",
  "officer_id": "550e8400-e29b-41d4-a716-446655440006",
  "assigned_by": "550e8400-e29b-41d4-a716-446655440007",
  "target": 250,
  "start_date": "2025-10-01",
  "deadline": "2025-12-31",
  "priority": "High",
  "status": "in-progress",
  "progress": 60.00,
  "notes": "Focus on Q4 delivery",
  "created_at": "2025-09-15T00:00:00Z",
  "updated_at": "2026-10-15T10:30:00Z",
  "created_by": "550e8400-e29b-41d4-a716-446655440007",
  "updated_by": "550e8400-e29b-41d4-a716-446655440007",
  "deleted_at": null
}
```

---

## 6.7 Table: activities

**Purpose**: Records quarterly activity reports against assigned goals, including quantities, descriptions, and status.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `goal_id` | `UUID` | NO | | References goals.id |
| `assignment_id` | `UUID` | YES | | References goal_assignments.id |
| `author_id` | `UUID` | NO | | References users.id (who submitted the report) |
| `quarter` | `INTEGER` | NO | | Quarter (1-4) |
| `quantity` | `INTEGER` | NO | | Quantity achieved in the quarter |
| `description` | `TEXT` | NO | | Description of activities performed |
| `achievements` | `TEXT` | YES | | Key achievements |
| `challenges` | `TEXT` | YES | | Challenges encountered |
| `remarks` | `TEXT` | YES | | Additional remarks |
| `status` | `VARCHAR(20)` | NO | `'Draft'` | Draft, Submitted, Approved, Rejected, Returned |
| `reviewer_comment` | `TEXT` | YES | | Feedback from reviewer |
| `reviewed_by` | `UUID` | YES | | References users.id (reviewer) |
| `reviewed_at` | `TIMESTAMPTZ` | YES | | When the review was performed |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `created_by` | `UUID` | YES | | References users.id |
| `updated_by` | `UUID` | YES | | References users.id |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `goal_id → goals.id`
- `assignment_id → goal_assignments.id`
- `author_id → users.id`
- `reviewed_by → users.id`
- `created_by → users.id`
- `updated_by → users.id`

**Constraints**:
- `quarter` must be between 1 and 4
- `quantity` must be >= 0
- `status` must be one of: 'Draft', 'Submitted', 'Approved', 'Rejected', 'Returned'
- Only 'Draft' and 'Returned' activities can be edited (enforced at application layer)
- One activity per goal per quarter per officer (unique constraint on goal_id + quarter + author_id where status != 'Rejected')

**Relationships**:
- Many-to-One: activities → goals
- Many-to-One: activities → goal_assignments
- Many-to-One: activities → users (author)
- Many-to-One: activities → users (reviewer)
- One-to-Many: activities → activity_evidence
- One-to-One: activities → approvals (logical relationship)

**Suggested Indexes**:
- `activities(goal_id)` — For joining with goals
- `activities(assignment_id)` — For joining with assignments
- `activities(author_id)` — For officer-specific activities
- `activities(status)` — For status-based filtering
- `activities(quarter)` — For quarter-based filtering
- `activities(goal_id, quarter)` — Composite for duplicate checking

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440008",
  "goal_id": "550e8400-e29b-41d4-a716-446655440004",
  "assignment_id": "550e8400-e29b-41d4-a716-446655440005",
  "author_id": "550e8400-e29b-41d4-a716-446655440006",
  "quarter": 2,
  "quantity": 150,
  "description": "Conducted health outreach in 5 villages",
  "achievements": "Reached 500 community members",
  "challenges": "Limited transportation",
  "remarks": "On track for quarterly target",
  "status": "Submitted",
  "reviewer_comment": null,
  "reviewed_by": null,
  "reviewed_at": null,
  "created_at": "2026-10-10T08:00:00Z",
  "updated_at": "2026-10-10T08:00:00Z",
  "created_by": "550e8400-e29b-41d4-a716-446655440006",
  "updated_by": "550e8400-e29b-41d4-a716-446655440006",
  "deleted_at": null
}
```

---

## 6.8 Table: activity_evidence

**Purpose**: Stores metadata for supporting files (images, documents, archives) attached to activity reports.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `activity_id` | `UUID` | NO | | References activities.id |
| `file_name` | `VARCHAR(255)` | NO | | Original file name |
| `file_size` | `BIGINT` | NO | | File size in bytes |
| `file_kind` | `VARCHAR(20)` | NO | | image, document, archive, or other |
| `file_url` | `TEXT` | NO | | Storage URL (Supabase Storage or similar) |
| `mime_type` | `VARCHAR(100)` | YES | | MIME type of the file |
| `uploaded_by` | `UUID` | NO | | References users.id |
| `uploaded_at` | `TIMESTAMPTZ` | NO | `now()` | Upload timestamp |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `activity_id → activities.id` (ON DELETE CASCADE)
- `uploaded_by → users.id`

**Constraints**:
- `file_kind` must be one of: 'image', 'document', 'archive', 'other'
- `file_size` must be > 0

**Relationships**:
- Many-to-One: activity_evidence → activities
- Many-to-One: activity_evidence → users

**Suggested Indexes**:
- `activity_evidence(activity_id)` — For joining with activities
- `activity_evidence(file_kind)` — For filtering by file type

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440009",
  "activity_id": "550e8400-e29b-41d4-a716-446655440008",
  "file_name": "village_health_report.pdf",
  "file_size": 2097152,
  "file_kind": "document",
  "file_url": "https://storage.supabase.co/evidence/village_health_report.pdf",
  "mime_type": "application/pdf",
  "uploaded_by": "550e8400-e29b-41d4-a716-446655440006",
  "uploaded_at": "2026-10-10T08:30:00Z",
  "created_at": "2026-10-10T08:30:00Z",
  "deleted_at": null
}
```

---

## 6.9 Table: approvals

**Purpose**: Records supervisory review decisions on submitted activity reports.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `activity_id` | `UUID` | NO | | References activities.id (unique) |
| `reviewer_id` | `UUID` | NO | | References users.id (supervisor/administrator) |
| `status` | `VARCHAR(20)` | NO | `'Pending'` | Pending, Approved, Rejected, Returned |
| `comments` | `TEXT` | YES | | Reviewer comments/feedback |
| `decision_date` | `TIMESTAMPTZ` | YES | | When the decision was made |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `now()` | Audit: last update timestamp |
| `created_by` | `UUID` | YES | | References users.id |
| `updated_by` | `UUID` | YES | | References users.id |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `activity_id → activities.id` (ON DELETE CASCADE)
- `reviewer_id → users.id`
- `created_by → users.id`
- `updated_by → users.id`

**Constraints**:
- `activity_id` must be unique (one approval per activity)
- `status` must be one of: 'Pending', 'Approved', 'Rejected', 'Returned'
- Reviewer cannot approve their own activity (enforced at application layer)

**Relationships**:
- One-to-One: approvals → activities (logical)
- Many-to-One: approvals → users (reviewer)

**Suggested Indexes**:
- `approvals(activity_id)` — Unique, for joining with activities
- `approvals(reviewer_id)` — For reviewer-specific approvals
- `approvals(status)` — For status-based filtering

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440010",
  "activity_id": "550e8400-e29b-41d4-a716-446655440008",
  "reviewer_id": "550e8400-e29b-41d4-a716-446655440007",
  "status": "Pending",
  "comments": null,
  "decision_date": null,
  "created_at": "2026-10-10T08:00:00Z",
  "updated_at": "2026-10-10T08:00:00Z",
  "created_by": "550e8400-e29b-41d4-a716-446655440006",
  "updated_by": "550e8400-e29b-41d4-a716-446655440006",
  "deleted_at": null
}
```

---

## 6.10 Table: notifications

**Purpose**: Stores system notifications sent to users for various events.

| Field | PostgreSQL Type | Nullable | Default | Description |
|-------|----------------|----------|---------|-------------|
| `id` | `UUID` | NO | `gen_random_uuid()` | Primary key |
| `user_id` | `UUID` | NO | | References users.id (recipient) |
| `title` | `VARCHAR(255)` | NO | | Notification title |
| `message` | `TEXT` | NO | | Notification message body |
| `type` | `VARCHAR(50)` | NO | | Notification type |
| `priority` | `VARCHAR(20)` | NO | `'Medium'` | High, Medium, or Low |
| `status` | `VARCHAR(20)` | NO | `'Unread'` | Unread, Read, or Archived |
| `related_module` | `VARCHAR(50)` | YES | | Related module (Planning, Reports, Performance, Users) |
| `related_id` | `UUID` | YES | | ID of related record in the module |
| `sender_id` | `UUID` | YES | | References users.id (sender) |
| `read_at` | `TIMESTAMPTZ` | YES | | When the notification was read |
| `created_at` | `TIMESTAMPTZ` | NO | `now()` | Creation timestamp |
| `deleted_at` | `TIMESTAMPTZ` | YES | | Soft delete timestamp |

**Primary Key**: `id`

**Foreign Keys**:
- `user_id → users.id` (ON DELETE CASCADE)
- `sender_id → users.id`

**Constraints**:
- `type` must be one of: 'Goal Assigned', 'Goal Updated', 'Quarter Deadline', 'Performance Reviewed', 'Report Generated', 'Approval Request', 'System Announcement', 'Account Activity'
- `priority` must be one of: 'High', 'Medium', 'Low'
- `status` must be one of: 'Unread', 'Read', 'Archived'

**Relationships**:
- Many-to-One: notifications → users (recipient)
- Many-to-One: notifications → users (sender)

**Suggested Indexes**:
- `notifications(user_id)` — For user-specific notifications
- `notifications(status)` — For unread/read filtering
- `notifications(created_at)` — For recent notifications first
- `notifications(user_id, status)` — Composite for user's unread notifications

**Example Record**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440011",
  "user_id": "550e8400-e29b-41d4-a716-446655440006",
  "title": "Goal Assigned",
  "message": "You have been assigned a new goal: Improve community health outreach",
  "type": "Goal Assigned",
  "priority": "High",
  "status": "Unread",
  "related_module": "Planning",
  "related_id": "550e8400-e29b-41d4-a716-446655440005",
  "sender_id": "550e8400-e29b-41d4-a716-446655440007",
  "read_at": null,
  "created_at": "2025-09-15T09:00:00Z",
  "deleted_at": null
}
```

---

# Chapter 7 — Entity Relationship Diagram (ERD)

## 7.1 Complete ERD

```mermaid
erDiagram
    roles ||--o{ users : "has many"
    roles ||--o{ role_permissions : "grants"
    permissions ||--o{ role_permissions : "granted to"
    users ||--o{ goal_assignments : "assigned to (officer)"
    users ||--o{ goal_assignments : "creates (supervisor)"
    users ||--o{ activities : "authors"
    users ||--o{ approvals : "reviews"
    users ||--o{ notifications : "receives"
    users ||--o{ activity_evidence : "uploads"
    goals ||--o{ goal_assignments : "assigned through"
    goals ||--o{ activities : "has many"
    goal_assignments ||--o{ activities : "has many"
    activities ||--o{ activity_evidence : "has evidence"
    activities ||--|| approvals : "has one approval"
    activity_evidence ||--|| activities : "belongs to"
    approvals ||--|| activities : "reviews"
```

## 7.2 Module-Level ERDs

### 7.2.1 Authentication & Authorization Module

```mermaid
erDiagram
    roles ||--o{ users : "assigns to"
    roles ||--o{ role_permissions : "has"
    permissions ||--o{ role_permissions : "assigned to"
    users }o--|| supabase_auth : "linked to"
```

### 7.2.2 Planning Module (Goals)

```mermaid
erDiagram
    goals ||--o{ goal_assignments : "assigned through"
    goals ||--o{ activities : "has activity reports"
    users ||--o{ goals : "creates"
```

### 7.2.3 Goal Assignment Module

```mermaid
erDiagram
    goals ||--o{ goal_assignments : "has assignments"
    users ||--o{ goal_assignments : "receives (officer)"
    users ||--o{ goal_assignments : "creates (supervisor)"
    goal_assignments ||--o{ activities : "has activities"
```

### 7.2.4 Activities & Evidence Module

```mermaid
erDiagram
    activities ||--o{ activity_evidence : "has evidence"
    activities ||--|| approvals : "has approval"
    users ||--o{ activities : "authors"
    goals ||--o{ activities : "belongs to"
    goal_assignments ||--o{ activities : "linked to"
```

### 7.2.5 Approvals Module

```mermaid
erDiagram
    activities ||--|| approvals : "is reviewed by"
    users ||--o{ approvals : "reviews (supervisor)"
    approvals ||--|| activities : "reviews"
```

### 7.2.6 Notifications Module

```mermaid
erDiagram
    users ||--o{ notifications : "receives"
    users }o--o{ notifications : "sends"
```

### 7.2.7 Performance & Reports Module

```mermaid
erDiagram
    goals }o--o{ performance : "derives"
    users }o--o{ performance : "scored"
    activities }o--o{ reports : "feeds into"
```

---

# Chapter 8 — Module Workflows

## 8.1 Goal Creation Workflow

```
┌─────────────┐
│  Supervisor │
│  or Officer │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  Create Goal        │
│  - Title            │
│  - Annual Target    │
│  - Fiscal Year      │
│  - Quarter          │
│  - Remarks          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Validate Input     │
│  - Target >= 0      │
│  - Quarter 1-4      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Save to goals      │
│  table              │
│  - Auto-split       │
│    quarterly        │
│    targets          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Return Goal ID     │
│  to Frontend        │
└─────────────────────┘
```

## 8.2 Goal Assignment Workflow

```
┌─────────────┐
│  Supervisor │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  Select Goal        │
│  Select Officer     │
│  Set Target,        │
│  Start Date,        │
│  Deadline, Priority │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Validate           │
│  - Officer exists   │
│  - Goal exists      │
│  - Deadline >=      │
│    Start Date       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Create             │
│  goal_assignment    │
│  record             │
│  - Status:          │
│    'assigned'       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Send Notification  │
│  to Officer         │
│  - Type:            │
│    'Goal Assigned'  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Return Assignment  │
│  ID to Frontend     │
└─────────────────────┘
```

## 8.3 Activity Submission Workflow

```
┌─────────────────┐
│  Officer        │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Select Goal        │
│  Select Quarter     │
│  Enter Quantity,    │
│  Description,       │
│  Achievements,      │
│  Challenges, Remarks│
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Validate           │
│  - No duplicate     │
│    for goal+quarter │
│  - Status is        │
│    Draft or         │
│    Returned         │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Save Activity      │
│  - Status: 'Draft'  │
│    or 'Submitted'   │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  If Submitted:      │
│  - Create approval  │
│    record           │
│  - Send notification│
│    to supervisor    │
└─────────────────────┘
```

## 8.4 Evidence Upload Workflow

```
┌─────────────────┐
│  Officer        │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Select Activity    │
│  Upload File(s)     │
│  Select File Kind   │
│  (image, document,  │
│   archive, other)   │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Store File in      │
│  Supabase Storage   │
│  Save metadata to   │
│  activity_evidence  │
│  table              │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Return Evidence    │
│  List to Frontend   │
└─────────────────────┘
```

## 8.5 Supervisor Review Workflow

```
┌─────────────┐
│  Supervisor │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  View Pending       │
│  Approvals          │
│  (status = 'Pending')│
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Select Action:     │
│  - Approve          │
│  - Return for       │
│    Revision         │
│  - Reject           │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Update Activity    │
│  Status and         │
│  Approval Record    │
│  - Add reviewer     │
│    comment          │
│  - Set decision     │
│    date             │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Send Notification  │
│  to Officer         │
│  - Type: 'Approval │
│    Request'         │
└─────────────────────┘
```

## 8.6 Performance Calculation Workflow

```
┌─────────────────────┐
│  System (Scheduled  │
│  or On-Demand)      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Query Approved     │
│  Activities         │
│  Group by Officer   │
│  and Goal           │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Calculate Progress │
│  = (Actual /        │
│    Target) * 100    │
│  Cap at 100%        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Determine Rating   │
│  >= 90: Outstanding │
│  >= 80: Excellent   │
│  >= 65: Good        │
│  < 65: Needs        │
│    Improvement      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Update/Insert      │
│  Performance Records│
│  Send Notification  │
│  - Type: 'Performance│
│    Reviewed'        │
└─────────────────────┘
```

## 8.7 Reporting Workflow

```
┌─────────────────┐
│  User           │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Select Report      │
│  Type (Quarterly,   │
│  Annual,            │
│  Performance,       │
│  Department)        │
│  Select Year/Quarter│
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Create Report      │
│  Record             │
│  - Status: 'Pending'│
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Generate Report    │
│  Data (background   │
│  job)               │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Export to Format   │
│  (PDF, Excel, CSV)  │
│  Update Report      │
│  Status: 'Completed'│
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Send Notification  │
│  - Type: 'Report   │
│    Generated'       │
└─────────────────────┘
```

---

# Chapter 9 — Authentication & Authorization

## 9.1 Login Flow

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   User      │     │   Next.js App    │     │   Supabase Auth │
└──────┬──────┘     └──────────┬───────┘     └──────────┬──────┘
       │                       │                        │
       │ 1. Enter credentials  │                        │
       │──────────────────────>│                        │
       │                       │                        │
       │                       │ 2. Verify credentials  │
       │                       │───────────────────────>│
       │                       │                        │
       │                       │<── 3. Return session ──│
       │                       │    (JWT + user data)   │
       │                       │                        │
       │ 4. Set session cookie │                        │
       │<──────────────────────│                        │
       │                       │                        │
       │ 5. Fetch user profile │                        │
       │──────────────────────>│                        │
       │                       │                        │
       │                       │ 6. Look up user in     │
       │                       │    CDPMS users table   │
       │                       │    by supabase_auth_id │
       │                       │                        │
       │<── 7. Return user ────│                        │
       │    profile + role     │                        │
       │                       │                        │
```

## 9.2 User Sessions

- Sessions are managed by **Supabase Auth** using JWT tokens
- Access tokens are short-lived (configurable, default 1 hour)
- Refresh tokens are used to obtain new access tokens
- Session data is stored in HTTP-only cookies for security
- The Next.js middleware validates sessions on protected routes

## 9.3 Roles

CDPMS defines the following built-in roles:

| Role | Description | Typical Users |
|------|-------------|---------------|
| **Administrator** | Full system access including user and role management | System administrators |
| **Supervisor** | Reviews and approves activity reports for their department | Department heads, team leads |
| **Community Development Officer** | Plans goals and submits quarterly activity reports | Field officers |
| **Data Entry Officer** | Enters quarterly results on behalf of officers | Administrative staff |
| **Viewer** | Read-only access to dashboards and reports | Stakeholders, auditors |

## 9.4 Permissions

Permissions follow the pattern `module.action` (e.g., `activities.submit`, `approvals.approve`).

### Permission Modules and Actions:

| Module | Actions |
|--------|---------|
| dashboard | view |
| planning | view, create, update, delete |
| assignments | view, create, update, reassign, delete |
| activities | view, create, edit, submit, delete |
| approvals | view, approve, reject, return |
| evidence | view, upload, delete |
| performance | view |
| reports | view, generate, export, delete |
| notifications | view, send |
| users | view, create, update, delete, reset-password |
| roles | view, create, update, delete |
| settings | view, update |

### Permission Rules:
1. **View is required** for all other actions in a module (if you can't view, you can't create/edit/delete)
2. **Removing View** automatically removes all other actions for that module
3. **Built-in roles** have predefined permission sets that cannot be modified
4. **Custom roles** can be created with any combination of permissions

## 9.5 Route Protection

All API routes are protected by middleware that:

1. **Validates the session** — Checks for a valid Supabase JWT
2. **Loads the user profile** — Looks up the user in the CDPMS `users` table
3. **Checks permissions** — Verifies the user has the required permission for the requested module/action
4. **Returns 401** if unauthenticated, **403** if unauthorized

### Protected Route Pattern:

```
GET /api/v1/activities
  → Middleware: authenticate() → authorize('activities.view') → Handler
```

## 9.6 Module Access by Role

| Module | Administrator | Supervisor | CD Officer | Data Entry | Viewer |
|--------|--------------|------------|------------|------------|--------|
| Dashboard | ✓ | ✓ | ✓ | ✓ | ✓ |
| Planning (Goals) | ✓ | ✓ | ✓ | - | - |
| Goal Assignment | ✓ | ✓ | - | - | - |
| Activities | ✓ | ✓ | ✓ | ✓ | ✓ (view only) |
| Approvals | ✓ | ✓ | - | - | - |
| Evidence | ✓ | ✓ | ✓ | ✓ | ✓ (view only) |
| Performance | ✓ | ✓ | ✓ | - | ✓ |
| Reports | ✓ | ✓ | ✓ | - | ✓ (view only) |
| Notifications | ✓ | ✓ | ✓ | ✓ | ✓ |
| Users | ✓ | - | - | - | - |
| Roles & Permissions | ✓ | - | - | - | - |
| Settings | ✓ | ✓ | ✓ | ✓ | ✓ |

## 9.7 Supervisor vs Administrator Permissions

| Capability | Administrator | Supervisor |
|------------|--------------|------------|
| Manage users | ✓ | ✗ |
| Manage roles | ✓ | ✗ |
| Approve any activity | ✓ | ✓ (own department only) |
| Create goals | ✓ | ✓ |
| Assign goals | ✓ | ✓ |
| View all reports | ✓ | ✓ (own department) |
| System settings | ✓ | ✗ |
| Audit log access | ✓ | ✗ |

## 9.8 Permission Matrix

```
                    Module Actions
Role                dashboard planning assignments activities approvals evidence performance reports notifications users roles settings
─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
Administrator       v,c,u,d   v,c,u,d  v,c,u,r,d    v,c,e,s,d  v,a,r,ret   v,u,d   v           v,g,e,d   v,s           v,c,u,d,r v,c,u,d v,u
Supervisor          v         v,c,u,d  v,c,u,r      v,c,e,s    v,a,r,ret   v,u     v           v,g         v,s           -       -       v,u
CD Officer          v         v,c      -            v,c,e,s    -           v,u     v           v           v,s           -       -       v,u
Data Entry Officer  v         -        -            v,c,e      -           v,u     -           -           v,s           -       -       v,u
Viewer              v         v        -            v          -           v       v           v           v,s           -       -       v,u

Legend: v=view, c=create, u=update, d=delete, r=reassign, e=edit, s=submit, a=approve, ret=return, g=generate, e=export
```

---

# Chapter 10 — API Blueprint

All API endpoints follow REST conventions under the `/api/v1/` prefix. Requests and responses use JSON. All endpoints require authentication unless noted.

## 10.1 Authentication Endpoints

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/api/v1/auth/login` | POST | Authenticate user via Supabase | No |
| `/api/v1/auth/logout` | POST | Sign out and clear session | Yes |
| `/api/v1/auth/me` | GET | Get current user profile | Yes |
| `/api/v1/auth/refresh` | POST | Refresh access token | No |

## 10.2 Users Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/users` | GET | List users with filters | Yes | `users.view` |
| `/api/v1/users` | POST | Create a new user | Yes | `users.create` |
| `/api/v1/users/:id` | GET | Get user by ID | Yes | `users.view` |
| `/api/v1/users/:id` | PUT | Update user | Yes | `users.update` |
| `/api/v1/users/:id` | DELETE | Soft delete user | Yes | `users.delete` |
| `/api/v1/users/:id/reset-password` | POST | Reset user password | Yes | `users.reset-password` |

**Request Body (Create User)**:
```json
{
  "firstName": "string",
  "lastName": "string",
  "employeeId": "string",
  "email": "string",
  "phone": "string",
  "department": "string",
  "position": "string",
  "office": "string",
  "roleId": "uuid",
  "status": "Active|Inactive|Suspended|Pending",
  "password": "string"
}
```

**Response**:
```json
{
  "id": "uuid",
  "firstName": "string",
  "lastName": "string",
  "employeeId": "string",
  "email": "string",
  "role": { "id": "uuid", "name": "string" },
  "department": "string",
  "status": "string",
  "createdAt": "datetime"
}
```

## 10.3 Roles Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/roles` | GET | List roles | Yes | `roles.view` |
| `/api/v1/roles` | POST | Create role | Yes | `roles.create` |
| `/api/v1/roles/:id` | GET | Get role by ID | Yes | `roles.view` |
| `/api/v1/roles/:id` | PUT | Update role | Yes | `roles.update` |
| `/api/v1/roles/:id` | DELETE | Delete role | Yes | `roles.delete` |
| `/api/v1/roles/:id/permissions` | GET | Get role permissions | Yes | `roles.view` |
| `/api/v1/roles/:id/permissions` | PUT | Update role permissions | Yes | `roles.update` |

## 10.4 Permissions Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/permissions` | GET | List all permissions | Yes | `roles.view` |
| `/api/v1/permissions/modules` | GET | Get permission modules | Yes | `roles.view` |

## 10.5 Goals Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/goals` | GET | List goals with filters | Yes | `planning.view` |
| `/api/v1/goals` | POST | Create goal | Yes | `planning.create` |
| `/api/v1/goals/:id` | GET | Get goal by ID | Yes | `planning.view` |
| `/api/v1/goals/:id` | PUT | Update goal | Yes | `planning.update` |
| `/api/v1/goals/:id` | DELETE | Soft delete goal | Yes | `planning.delete` |
| `/api/v1/goals/:id/quarters` | GET | Get quarterly breakdown | Yes | `planning.view` |

## 10.6 Goal Assignments Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/assignments` | GET | List assignments with filters | Yes | `assignments.view` |
| `/api/v1/assignments` | POST | Create assignment | Yes | `assignments.create` |
| `/api/v1/assignments/:id` | GET | Get assignment by ID | Yes | `assignments.view` |
| `/api/v1/assignments/:id` | PUT | Update assignment | Yes | `assignments.update` |
| `/api/v1/assignments/:id` | DELETE | Soft delete assignment | Yes | `assignments.delete` |
| `/api/v1/assignments/:id/reassign` | POST | Reassign to different officer | Yes | `assignments.reassign` |

## 10.7 Activities Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/activities` | GET | List activities with filters | Yes | `activities.view` |
| `/api/v1/activities` | POST | Create activity | Yes | `activities.create` |
| `/api/v1/activities/:id` | GET | Get activity by ID | Yes | `activities.view` |
| `/api/v1/activities/:id` | PUT | Update activity | Yes | `activities.edit` |
| `/api/v1/activities/:id` | DELETE | Soft delete activity | Yes | `activities.delete` |
| `/api/v1/activities/:id/submit` | POST | Submit activity for review | Yes | `activities.submit` |

## 10.8 Activity Evidence Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/evidence` | GET | List evidence with filters | Yes | `evidence.view` |
| `/api/v1/evidence` | POST | Upload evidence file | Yes | `evidence.upload` |
| `/api/v1/evidence/:id` | GET | Get evidence by ID | Yes | `evidence.view` |
| `/api/v1/evidence/:id` | DELETE | Delete evidence file | Yes | `evidence.delete` |
| `/api/v1/evidence/:id/download` | GET | Download evidence file | Yes | `evidence.view` |

## 10.9 Approvals Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/approvals` | GET | List pending approvals | Yes | `approvals.view` |
| `/api/v1/approvals/:id` | GET | Get approval by ID | Yes | `approvals.view` |
| `/api/v1/approvals/:id/approve` | POST | Approve activity | Yes | `approvals.approve` |
| `/api/v1/approvals/:id/return` | POST | Return for revision | Yes | `approvals.return` |
| `/api/v1/approvals/:id/reject` | POST | Reject activity | Yes | `approvals.reject` |

**Request Body (Approve/Return/Reject)**:
```json
{
  "comments": "string"
}
```

## 10.10 Notifications Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/notifications` | GET | List user notifications | Yes | `notifications.view` |
| `/api/v1/notifications` | POST | Create notification | Yes | `notifications.send` |
| `/api/v1/notifications/:id` | GET | Get notification by ID | Yes | `notifications.view` |
| `/api/v1/notifications/:id/read` | POST | Mark as read | Yes | `notifications.view` |
| `/api/v1/notifications/:id/archive` | POST | Archive notification | Yes | `notifications.view` |
| `/api/v1/notifications/unread-count` | GET | Get unread count | Yes | `notifications.view` |

## 10.11 Performance Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/performance` | GET | List performance records | Yes | `performance.view` |
| `/api/v1/performance/ranking` | GET | Get officer rankings | Yes | `performance.view` |
| `/api/v1/performance/quarter/:quarter` | GET | Get quarter progress | Yes | `performance.view` |

## 10.12 Reports Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/reports` | GET | List reports | Yes | `reports.view` |
| `/api/v1/reports` | POST | Generate report | Yes | `reports.generate` |
| `/api/v1/reports/:id` | GET | Get report by ID | Yes | `reports.view` |
| `/api/v1/reports/:id` | DELETE | Delete report | Yes | `reports.delete` |
| `/api/v1/reports/:id/export` | POST | Export report | Yes | `reports.export` |

## 10.13 Settings Endpoints

| Endpoint | Method | Description | Auth Required | Permission |
|----------|--------|-------------|---------------|------------|
| `/api/v1/settings` | GET | Get system settings | Yes | `settings.view` |
| `/api/v1/settings` | PUT | Update system settings | Yes | `settings.update` |
| `/api/v1/settings/preferences` | GET | Get user preferences | Yes | `settings.view` |
| `/api/v1/settings/preferences` | PUT | Update user preferences | Yes | `settings.update` |

---

# Chapter 11 — Drizzle ORM Design

## 11.1 Schema Organization

The Drizzle ORM schema will be organized in a single schema file with table definitions and relations:

```
lib/db/schema.ts
├── roles table
├── permissions table
├── rolePermissions table (junction)
├── users table
├── goals table
├── goalAssignments table
├── activities table
├── activityEvidence table
├── approvals table
└── notifications table
```

## 11.2 Table Schema Designs (Drizzle)

### 11.2.1 roles

```typescript
import { pgTable, uuid, varchar, text, boolean, timestamp, index } from 'drizzle-orm/pg-core';

export const roles = pgTable('roles', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  description: text('description'),
  builtIn: boolean('built_in').notNull().default(false),
  status: varchar('status', { length: 20 }).notNull().default('Active'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
  updatedBy: uuid('updated_by').references(() => users.id),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  nameIdx: index('roles_name_idx').on(table.name),
  statusIdx: index('roles_status_idx').on(table.status),
}));
```

### 11.2.2 permissions

```typescript
export const permissions = pgTable('permissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  key: varchar('key', { length: 100 }).notNull().unique(),
  module: varchar('module', { length: 50 }).notNull(),
  action: varchar('action', { length: 50 }).notNull(),
  description: text('description'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  keyIdx: index('permissions_key_idx').on(table.key),
  moduleIdx: index('permissions_module_idx').on(table.module),
  moduleActionIdx: index('permissions_module_action_idx').on(table.module, table.action),
}));
```

### 11.2.3 rolePermissions (junction table)

```typescript
export const rolePermissions = pgTable('role_permissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  roleId: uuid('role_id').notNull().references(() => roles.id, { onDelete: 'cascade' }),
  permissionId: uuid('permission_id').notNull().references(() => permissions.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
}, (table) => ({
  roleIdIdx: index('role_permissions_role_id_idx').on(table.roleId),
  permissionIdIdx: index('role_permissions_permission_id_idx').on(table.permissionId),
  rolePermissionUnique: index('role_permissions_role_permission_idx').on(table.roleId, table.permissionId).unique(),
}));
```

### 11.2.4 users

```typescript
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  supabaseAuthId: uuid('supabase_auth_id').notNull().unique(),
  employeeId: varchar('employee_id', { length: 50 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 20 }),
  roleId: uuid('role_id').notNull().references(() => roles.id),
  department: varchar('department', { length: 100 }).notNull(),
  position: varchar('position', { length: 100 }),
  office: varchar('office', { length: 100 }),
  status: varchar('status', { length: 20 }).notNull().default('Active'),
  dateJoined: date('date_joined').notNull(),
  lastLogin: timestamp('last_login', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
  updatedBy: uuid('updated_by').references(() => users.id),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  emailIdx: index('users_email_idx').on(table.email),
  employeeIdIdx: index('users_employee_id_idx').on(table.employeeId),
  roleIdIdx: index('users_role_id_idx').on(table.roleId),
  departmentIdx: index('users_department_idx').on(table.department),
  statusIdx: index('users_status_idx').on(table.status),
  supabaseAuthIdIdx: index('users_supabase_auth_id_idx').on(table.supabaseAuthId),
}));
```

### 11.2.5 goals

```typescript
export const goals = pgTable('goals', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 255 }).notNull(),
  fiscalYear: varchar('fiscal_year', { length: 20 }).notNull(),
  annualTarget: integer('annual_target').notNull(),
  quarter: integer('quarter').notNull(),
  progress: numeric('progress', { precision: 5, scale: 2 }).notNull().default('0'),
  status: varchar('status', { length: 20 }).notNull().default('not-started'),
  remarks: text('remarks'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
  updatedBy: uuid('updated_by').references(() => users.id),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  fiscalYearIdx: index('goals_fiscal_year_idx').on(table.fiscalYear),
  statusIdx: index('goals_status_idx').on(table.status),
  createdByIdx: index('goals_created_by_idx').on(table.createdBy),
}));
```

### 11.2.6 goalAssignments

```typescript
export const goalAssignments = pgTable('goal_assignments', {
  id: uuid('id').primaryKey().defaultRandom(),
  goalId: uuid('goal_id').notNull().references(() => goals.id, { onDelete: 'cascade' }),
  officerId: uuid('officer_id').notNull().references(() => users.id),
  assignedBy: uuid('assigned_by').notNull().references(() => users.id),
  target: integer('target').notNull(),
  startDate: date('start_date').notNull(),
  deadline: date('deadline').notNull(),
  priority: varchar('priority', { length: 20 }).notNull().default('Medium'),
  status: varchar('status', { length: 20 }).notNull().default('assigned'),
  progress: numeric('progress', { precision: 5, scale: 2 }).notNull().default('0'),
  notes: text('notes'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
  updatedBy: uuid('updated_by').references(() => users.id),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  goalIdIdx: index('goal_assignments_goal_id_idx').on(table.goalId),
  officerIdIdx: index('goal_assignments_officer_id_idx').on(table.officerId),
  statusIdx: index('goal_assignments_status_idx').on(table.status),
  deadlineIdx: index('goal_assignments_deadline_idx').on(table.deadline),
}));
```

### 11.2.7 activities

```typescript
export const activities = pgTable('activities', {
  id: uuid('id').primaryKey().defaultRandom(),
  goalId: uuid('goal_id').notNull().references(() => goals.id),
  assignmentId: uuid('assignment_id').references(() => goalAssignments.id),
  authorId: uuid('author_id').notNull().references(() => users.id),
  quarter: integer('quarter').notNull(),
  quantity: integer('quantity').notNull(),
  description: text('description').notNull(),
  achievements: text('achievements'),
  challenges: text('challenges'),
  remarks: text('remarks'),
  status: varchar('status', { length: 20 }).notNull().default('Draft'),
  reviewerComment: text('reviewer_comment'),
  reviewedBy: uuid('reviewed_by').references(() => users.id),
  reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
  updatedBy: uuid('updated_by').references(() => users.id),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  goalIdIdx: index('activities_goal_id_idx').on(table.goalId),
  assignmentIdIdx: index('activities_assignment_id_idx').on(table.assignmentId),
  authorIdIdx: index('activities_author_id_idx').on(table.authorId),
  statusIdx: index('activities_status_idx').on(table.status),
  quarterIdx: index('activities_quarter_idx').on(table.quarter),
  goalQuarterIdx: index('activities_goal_quarter_idx').on(table.goalId, table.quarter),
}));
```

### 11.2.8 activityEvidence

```typescript
export const activityEvidence = pgTable('activity_evidence', {
  id: uuid('id').primaryKey().defaultRandom(),
  activityId: uuid('activity_id').notNull().references(() => activities.id, { onDelete: 'cascade' }),
  fileName: varchar('file_name', { length: 255 }).notNull(),
  fileSize: bigint('file_size', { mode: 'number' }).notNull(),
  fileKind: varchar('file_kind', { length: 20 }).notNull(),
  fileUrl: text('file_url').notNull(),
  mimeType: varchar('mime_type', { length: 100 }),
  uploadedBy: uuid('uploaded_by').notNull().references(() => users.id),
  uploadedAt: timestamp('uploaded_at', { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  activityIdIdx: index('activity_evidence_activity_id_idx').on(table.activityId),
  fileKindIdx: index('activity_evidence_file_kind_idx').on(table.fileKind),
}));
```

### 11.2.9 approvals

```typescript
export const approvals = pgTable('approvals', {
  id: uuid('id').primaryKey().defaultRandom(),
  activityId: uuid('activity_id').notNull().references(() => activities.id, { onDelete: 'cascade' }).unique(),
  reviewerId: uuid('reviewer_id').notNull().references(() => users.id),
  status: varchar('status', { length: 20 }).notNull().default('Pending'),
  comments: text('comments'),
  decisionDate: timestamp('decision_date', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  createdBy: uuid('created_by').references(() => users.id),
  updatedBy: uuid('updated_by').references(() => users.id),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  activityIdIdx: index('approvals_activity_id_idx').on(table.activityId).unique(),
  reviewerIdIdx: index('approvals_reviewer_id_idx').on(table.reviewerId),
  statusIdx: index('approvals_status_idx').on(table.status),
}));
```

### 11.2.10 notifications

```typescript
export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  message: text('message').notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  priority: varchar('priority', { length: 20 }).notNull().default('Medium'),
  status: varchar('status', { length: 20 }).notNull().default('Unread'),
  relatedModule: varchar('related_module', { length: 50 }),
  relatedId: uuid('related_id'),
  senderId: uuid('sender_id').references(() => users.id),
  readAt: timestamp('read_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  userIdIdx: index('notifications_user_id_idx').on(table.userId),
  statusIdx: index('notifications_status_idx').on(table.status),
  createdAtIdx: index('notifications_created_at_idx').on(table.createdAt),
  userStatusIdx: index('notifications_user_status_idx').on(table.userId, table.status),
}));
```

## 11.3 Relations Definition

```typescript
import { relations } from 'drizzle-orm';

export const rolesRelations = relations(roles, ({ many, one }) => ({
  users: many(users),
  rolePermissions: many(rolePermissions),
  createdBy: one(users, {
    fields: [roles.createdBy],
    references: [users.id],
  }),
  updatedBy: one(users, {
    fields: [roles.updatedBy],
    references: [users.id],
  }),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  role: one(roles, {
    fields: [users.roleId],
    references: [roles.id],
  }),
  goalAssignmentsAsOfficer: many(goalAssignments, { relationName: 'officer' }),
  goalAssignmentsAsSupervisor: many(goalAssignments, { relationName: 'supervisor' }),
  activities: many(activities),
  approvals: many(approvals),
  notifications: many(notifications),
  activityEvidence: many(activityEvidence),
  createdBy: one(users, {
    fields: [users.createdBy],
    references: [users.id],
  }),
  updatedBy: one(users, {
    fields: [users.updatedBy],
    references: [users.id],
  }),
}));

export const goalsRelations = relations(goals, ({ many, one }) => ({
  goalAssignments: many(goalAssignments),
  activities: many(activities),
  createdBy: one(users, {
    fields: [goals.createdBy],
    references: [users.id],
  }),
  updatedBy: one(users, {
    fields: [goals.updatedBy],
    references: [users.id],
  }),
}));

export const goalAssignmentsRelations = relations(goalAssignments, ({ one, many }) => ({
  goal: one(goals, {
    fields: [goalAssignments.goalId],
    references: [goals.id],
  }),
  officer: one(users, {
    fields: [goalAssignments.officerId],
    references: [users.id],
    relationName: 'officer',
  }),
  supervisor: one(users, {
    fields: [goalAssignments.assignedBy],
    references: [users.id],
    relationName: 'supervisor',
  }),
  activities: many(activities),
}));

export const activitiesRelations = relations(activities, ({ one, many }) => ({
  goal: one(goals, {
    fields: [activities.goalId],
    references: [goals.id],
  }),
  assignment: one(goalAssignments, {
    fields: [activities.assignmentId],
    references: [goalAssignments.id],
  }),
  author: one(users, {
    fields: [activities.authorId],
    references: [users.id],
  }),
  reviewer: one(users, {
    fields: [activities.reviewedBy],
    references: [users.id],
  }),
  evidence: many(activityEvidence),
  approval: one(approvals),
}));

export const activityEvidenceRelations = relations(activityEvidence, ({ one }) => ({
  activity: one(activities, {
    fields: [activityEvidence.activityId],
    references: [activities.id],
  }),
  uploadedBy: one(users, {
    fields: [activityEvidence.uploadedBy],
    references: [users.id],
  }),
}));

export const approvalsRelations = relations(approvals, ({ one }) => ({
  activity: one(activities, {
    fields: [approvals.activityId],
    references: [activities.id],
  }),
  reviewer: one(users, {
    fields: [approvals.reviewerId],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
  sender: one(users, {
    fields: [notifications.senderId],
    references: [users.id],
  }),
}));
```

## 11.4 Type Inference

Drizzle ORM will automatically infer TypeScript types from the schema:

```typescript
export type Role = typeof roles.$inferSelect;
export type NewRole = typeof roles.$inferInsert;
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
// ... etc for all tables
```

---

# Chapter 12 — PostgreSQL Schema Plan

## 12.1 Complete SQL Schema

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- Table: roles
-- ============================================
CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  built_in BOOLEAN NOT NULL DEFAULT FALSE,
  status VARCHAR(20) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX roles_name_idx ON roles(name);
CREATE INDEX roles_status_idx ON roles(status);

-- ============================================
-- Table: permissions
-- ============================================
CREATE TABLE permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) NOT NULL UNIQUE,
  module VARCHAR(50) NOT NULL,
  action VARCHAR(50) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  CONSTRAINT permissions_module_action_unique UNIQUE (module, action)
);

CREATE INDEX permissions_key_idx ON permissions(key);
CREATE INDEX permissions_module_idx ON permissions(module);

-- ============================================
-- Table: role_permissions (junction)
-- ============================================
CREATE TABLE role_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  CONSTRAINT role_permissions_role_permission_unique UNIQUE (role_id, permission_id)
);

CREATE INDEX role_permissions_role_id_idx ON role_permissions(role_id);
CREATE INDEX role_permissions_permission_id_idx ON role_permissions(permission_id);

-- ============================================
-- Table: users
-- ============================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supabase_auth_id UUID NOT NULL UNIQUE,
  employee_id VARCHAR(50) NOT NULL UNIQUE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  role_id UUID NOT NULL REFERENCES roles(id),
  department VARCHAR(100) NOT NULL,
  position VARCHAR(100),
  office VARCHAR(100),
  status VARCHAR(20) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Suspended', 'Pending')),
  date_joined DATE NOT NULL,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX users_email_idx ON users(email);
CREATE INDEX users_employee_id_idx ON users(employee_id);
CREATE INDEX users_role_id_idx ON users(role_id);
CREATE INDEX users_department_idx ON users(department);
CREATE INDEX users_status_idx ON users(status);
CREATE INDEX users_supabase_auth_id_idx ON users(supabase_auth_id);

-- ============================================
-- Table: goals
-- ============================================
CREATE TABLE goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  fiscal_year VARCHAR(20) NOT NULL,
  annual_target INTEGER NOT NULL CHECK (annual_target >= 0),
  quarter INTEGER NOT NULL CHECK (quarter >= 1 AND quarter <= 4),
  progress NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  status VARCHAR(20) NOT NULL DEFAULT 'not-started' CHECK (status IN ('not-started', 'in-progress', 'completed', 'overdue')),
  remarks TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX goals_fiscal_year_idx ON goals(fiscal_year);
CREATE INDEX goals_status_idx ON goals(status);
CREATE INDEX goals_created_by_idx ON goals(created_by);

-- ============================================
-- Table: goal_assignments
-- ============================================
CREATE TABLE goal_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id UUID NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  officer_id UUID NOT NULL REFERENCES users(id),
  assigned_by UUID NOT NULL REFERENCES users(id),
  target INTEGER NOT NULL,
  start_date DATE NOT NULL,
  deadline DATE NOT NULL CHECK (deadline >= start_date),
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium' CHECK (priority IN ('High', 'Medium', 'Low')),
  status VARCHAR(20) NOT NULL DEFAULT 'assigned' CHECK (status IN ('assigned', 'in-progress', 'completed', 'overdue')),
  progress NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX goal_assignments_goal_id_idx ON goal_assignments(goal_id);
CREATE INDEX goal_assignments_officer_id_idx ON goal_assignments(officer_id);
CREATE INDEX goal_assignments_status_idx ON goal_assignments(status);
CREATE INDEX goal_assignments_deadline_idx ON goal_assignments(deadline);

-- ============================================
-- Table: activities
-- ============================================
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id UUID NOT NULL REFERENCES goals(id),
  assignment_id UUID REFERENCES goal_assignments(id),
  author_id UUID NOT NULL REFERENCES users(id),
  quarter INTEGER NOT NULL CHECK (quarter >= 1 AND quarter <= 4),
  quantity INTEGER NOT NULL CHECK (quantity >= 0),
  description TEXT NOT NULL,
  achievements TEXT,
  challenges TEXT,
  remarks TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Submitted', 'Approved', 'Rejected', 'Returned')),
  reviewer_comment TEXT,
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id),
  deleted_at TIMESTAMPTZ,
  CONSTRAINT activities_goal_quarter_author_unique UNIQUE (goal_id, quarter, author_id) WHERE status != 'Rejected' AND deleted_at IS NULL
);

CREATE INDEX activities_goal_id_idx ON activities(goal_id);
CREATE INDEX activities_assignment_id_idx ON activities(assignment_id);
CREATE INDEX activities_author_id_idx ON activities(author_id);
CREATE INDEX activities_status_idx ON activities(status);
CREATE INDEX activities_quarter_idx ON activities(quarter);
CREATE INDEX activities_goal_quarter_idx ON activities(goal_id, quarter);

-- ============================================
-- Table: activity_evidence
-- ============================================
CREATE TABLE activity_evidence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_size BIGINT NOT NULL CHECK (file_size > 0),
  file_kind VARCHAR(20) NOT NULL CHECK (file_kind IN ('image', 'document', 'archive', 'other')),
  file_url TEXT NOT NULL,
  mime_type VARCHAR(100),
  uploaded_by UUID NOT NULL REFERENCES users(id),
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX activity_evidence_activity_id_idx ON activity_evidence(activity_id);
CREATE INDEX activity_evidence_file_kind_idx ON activity_evidence(file_kind);

-- ============================================
-- Table: approvals
-- ============================================
CREATE TABLE approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE UNIQUE,
  reviewer_id UUID NOT NULL REFERENCES users(id),
  status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected', 'Returned')),
  comments TEXT,
  decision_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  updated_by UUID REFERENCES users(id),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX approvals_activity_id_idx ON approvals(activity_id);
CREATE INDEX approvals_reviewer_id_idx ON approvals(reviewer_id);
CREATE INDEX approvals_status_idx ON approvals(status);

-- ============================================
-- Table: notifications
-- ============================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(50) NOT NULL,
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium' CHECK (priority IN ('High', 'Medium', 'Low')),
  status VARCHAR(20) NOT NULL DEFAULT 'Unread' CHECK (status IN ('Unread', 'Read', 'Archived')),
  related_module VARCHAR(50),
  related_id UUID,
  sender_id UUID REFERENCES users(id),
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX notifications_user_id_idx ON notifications(user_id);
CREATE INDEX notifications_status_idx ON notifications(status);
CREATE INDEX notifications_created_at_idx ON notifications(created_at);
CREATE INDEX notifications_user_status_idx ON notifications(user_id, status);

-- ============================================
-- Updated At Triggers
-- ============================================
-- Create a function to auto-update updated_at on each table
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_roles_updated_at BEFORE UPDATE ON roles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_permissions_updated_at BEFORE UPDATE ON permissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goals_updated_at BEFORE UPDATE ON goals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goal_assignments_updated_at BEFORE UPDATE ON goal_assignments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON activities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_activity_evidence_updated_at BEFORE UPDATE ON activity_evidence FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_approvals_updated_at BEFORE UPDATE ON approvals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_notifications_updated_at BEFORE UPDATE ON notifications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

## 12.2 Seed Data Plan

### 12.2.1 Roles (Built-in)

| Name | Description | Built-in |
|------|-------------|----------|
| Administrator | Full system access | Yes |
| Supervisor | Reviews and approves reports | Yes |
| Community Development Officer | Plans goals and submits reports | Yes |
| Data Entry Officer | Enters quarterly results | Yes |
| Viewer | Read-only access | Yes |

### 12.2.2 Permissions

All permissions derived from the `PERMISSION_MODULES` configuration in the frontend.

### 12.2.3 Default Role Permissions

- **Administrator**: All permissions across all modules
- **Supervisor**: View, create, update in planning; view, update in assignments; view, approve, reject, return in approvals; view in all other modules
- **Community Development Officer**: View, create, update in planning; view, create, edit, submit in activities; view in evidence, performance, reports, notifications
- **Data Entry Officer**: View, create, edit in activities; view in evidence, notifications
- **Viewer**: View in all modules

---

# Chapter 13 — Backend Folder Structure

## 13.1 Proposed Folder Structure

```
backend/
├── lib/
│   ├── db/
│   │   ├── schema.ts              # Drizzle ORM table definitions
│   │   ├── relations.ts           # Table relationships
│   │   ├── index.ts               # Database client export
│   │   └── migrations/            # SQL migration files (generated by Drizzle)
│   ├── auth/
│   │   ├── supabase.ts            # Supabase client configuration
│   │   ├── middleware.ts          # Authentication middleware
│   │   └── session.ts             # Session management utilities
│   ├── permissions/
│   │   ├── check.ts               # Permission checking logic
│   │   ├── matrix.ts              # Permission matrix definitions
│   │   └── middleware.ts          # Authorization middleware
│   ├── validation/
│   │   ├── schemas.ts             # Zod validation schemas
│   │   └── middleware.ts          # Request validation middleware
│   └── utils/
│       ├── audit.ts               # Audit logging utilities
│       ├── soft-delete.ts         # Soft delete helpers
│       └── response.ts            # Standard API response helpers
├── services/
│   ├── auth.service.ts            # Authentication business logic
│   ├── user.service.ts            # User management logic
│   ├── role.service.ts            # Role management logic
│   ├── goal.service.ts            # Goal management logic
│   ├── assignment.service.ts      # Goal assignment logic
│   ├── activity.service.ts        # Activity management logic
│   ├── evidence.service.ts        # Evidence file management
│   ├── approval.service.ts        # Approval workflow logic
│   ├── notification.service.ts    # Notification logic
│   ├── performance.service.ts     # Performance calculation logic
│   ├── report.service.ts          # Report generation logic
│   └── settings.service.ts        # System settings logic
├── api/
│   └── v1/
│       ├── auth/
│       │   ├── login/route.ts
│       │   ├── logout/route.ts
│       │   ├── me/route.ts
│       │   └── refresh/route.ts
│       ├── users/
│       │   ├── route.ts           # GET, POST
│       │   └── [id]/route.ts      # GET, PUT, DELETE
│       ├── roles/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── permissions/
│       │   └── route.ts
│       ├── goals/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── assignments/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── activities/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── evidence/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── approvals/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── notifications/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── performance/
│       │   ├── route.ts
│       │   └── ranking/route.ts
│       ├── reports/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       └── settings/
│           └── route.ts
├── types/
│   ├── index.ts                   # Global TypeScript types
│   └── database.ts                # Database-specific types
├── config/
│   ├── index.ts                   # Application configuration
│   └── database.ts                # Database connection config
└── middleware.ts                  # Next.js middleware (auth, CORS, etc.)
```

## 13.2 Directory Purpose

| Directory | Purpose |
|-----------|---------|
| `lib/db/` | Database connection, Drizzle schema, relations, and migrations |
| `lib/auth/` | Supabase authentication client, session middleware, token validation |
| `lib/permissions/` | Permission checking, RBAC middleware, permission matrix |
| `lib/validation/` | Zod schemas for request validation, validation middleware |
| `lib/utils/` | Shared utilities: audit logging, soft delete helpers, response formatting |
| `services/` | Business logic layer — each service handles one domain module |
| `api/v1/` | Next.js Route Handlers — RESTful API endpoints organized by resource |
| `types/` | TypeScript type definitions shared across the backend |
| `config/` | Application configuration, environment variables, database config |

## 13.3 Layer Responsibilities

- **API Layer**: HTTP request/response handling, routing, authentication/authorization middleware
- **Service Layer**: Business logic, validation, transaction management, workflow rules
- **Data Access Layer**: Drizzle ORM queries, database schema, migrations
- **Database Layer**: PostgreSQL tables, indexes, constraints, triggers

---

# Chapter 14 — Backend Development Roadmap

## 14.1 Phase 1: Foundation & Authentication

**Duration**: 1-2 weeks

### Tables to Build
1. `roles`
2. `permissions`
3. `role_permissions`
4. `users`

### APIs to Implement
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `GET /api/v1/users`, `POST /api/v1/users`
- `GET /api/v1/users/:id`, `PUT /api/v1/users/:id`, `DELETE /api/v1/users/:id`
- `GET /api/v1/roles`, `POST /api/v1/roles`
- `GET /api/v1/permissions`

### Features to Complete
- Supabase Auth integration
- Session management middleware
- Role-based access control middleware
- User registration and profile management
- Role and permission management

### Testing Requirements
- Unit tests for permission checking
- Integration tests for auth login/logout
- API tests for user CRUD operations
- Role-based access control tests

---

## 14.2 Phase 2: Core Business Logic

**Duration**: 2-3 weeks

### Tables to Build
1. `goals`
2. `goal_assignments`
3. `activities`
4. `activity_evidence`

### APIs to Implement
- `GET/POST /api/v1/goals`, `GET/PUT/DELETE /api/v1/goals/:id`
- `GET/POST /api/v1/assignments`, `GET/PUT/DELETE /api/v1/assignments/:id`
- `GET/POST /api/v1/activities`, `GET/PUT/DELETE /api/v1/activities/:id`
- `POST /api/v1/activities/:id/submit`
- `GET/POST /api/v1/evidence`, `GET/DELETE /api/v1/evidence/:id`

### Features to Complete
- Goal creation with quarterly target splitting
- Goal assignment to officers with deadlines and priorities
- Activity submission (Draft → Submitted workflow)
- Evidence file upload and metadata storage
- "One activity per goal per quarter" validation
- Activity editability rules (Draft/Returned only)

### Testing Requirements
- Unit tests for goal progress calculation
- Integration tests for goal assignment workflow
- API tests for activity submission and evidence upload
- Validation tests for duplicate activity prevention

---

## 14.3 Phase 3: Review & Approval

**Duration**: 1-2 weeks

### Tables to Build
1. `approvals`
2. `notifications`

### APIs to Implement
- `GET /api/v1/approvals`, `GET /api/v1/approvals/:id`
- `POST /api/v1/approvals/:id/approve`, `/return`, `/reject`
- `GET /api/v1/notifications`, `POST /api/v1/notifications`
- `POST /api/v1/notifications/:id/read`, `/archive`
- `GET /api/v1/notifications/unread-count`

### Features to Complete
- Supervisor review workflow (Approve/Return/Reject)
- Reviewer comment storage
- Approval status transitions
- Notification creation for approval events
- Self-review prevention (supervisors cannot approve their own submissions)
- Notification status management (Unread/Read/Archived)

### Testing Requirements
- Unit tests for approval status transitions
- Integration tests for approval workflow
- API tests for approve/return/reject actions
- Notification delivery tests

---

## 14.4 Phase 4: Analytics & Reporting

**Duration**: 1-2 weeks

### Tables to Build
- No new tables (uses existing data with computed views)

### APIs to Implement
- `GET /api/v1/performance`, `GET /api/v1/performance/ranking`
- `GET /api/v1/performance/quarter/:quarter`
- `GET/POST /api/v1/reports`, `GET/DELETE /api/v1/reports/:id`
- `POST /api/v1/reports/:id/export`

### Features to Complete
- Performance score calculation from approved activities
- Performance rating (Outstanding/Excellent/Good/Needs Improvement)
- Officer ranking by department
- Report generation (Quarterly, Annual, Performance, Department)
- Report export (PDF, Excel, CSV, Print)
- Report status tracking

### Testing Requirements
- Unit tests for performance calculation formulas
- Integration tests for report generation
- API tests for performance ranking
- Export format validation tests

---

## 14.5 Phase 5: Settings & Polish

**Duration**: 1 week

### Tables to Build
- No new tables (settings stored as key-value or in existing tables)

### APIs to Implement
- `GET/PUT /api/v1/settings`
- `GET/PUT /api/v1/settings/preferences`

### Features to Complete
- System configuration management
- User preferences (theme, language, notification settings)
- Fiscal year configuration
- Audit logging for all data modifications
- Soft delete implementation across all tables
- Performance optimization (indexes, query optimization)

### Testing Requirements
- Full regression test suite
- Performance benchmarks
- Security audit
- Documentation review

---

# Chapter 15 — Best Practices

## 15.1 Database Optimization

### Indexing Strategy
- Create indexes on all foreign key columns
- Create composite indexes for common query patterns (e.g., `activities(goal_id, quarter)`)
- Create indexes on frequently filtered columns (status, quarter, department)
- Use unique indexes for business uniqueness constraints (e.g., one activity per goal per quarter)

### Query Optimization
- Use `EXPLAIN ANALYZE` to identify slow queries
- Avoid `SELECT *` — specify only needed columns
- Use pagination for list endpoints (`LIMIT`/`OFFSET` or cursor-based)
- Use joins instead of multiple queries where appropriate
- Consider materialized views for complex reporting queries

### Connection Management
- Use connection pooling (PgBouncer or similar)
- Set appropriate connection timeouts
- Monitor connection usage

## 15.2 Transactions

### When to Use Transactions
- Multi-table operations (e.g., creating an activity and its approval record simultaneously)
- Financial or critical data operations
- Operations that must succeed or fail as a unit

### Transaction Pattern
```typescript
// Example pattern (design only)
await db.transaction(async (tx) => {
  await tx.insert(activities).values(activityData);
  await tx.insert(approvals).values(approvalData);
  await tx.insert(notifications).values(notificationData);
});
```

## 15.3 Indexes

### Recommended Indexes Summary

| Table | Columns | Type |
|-------|---------|------|
| users | email | Unique |
| users | employee_id | Unique |
| users | role_id | B-Tree |
| users | department | B-Tree |
| users | status | B-Tree |
| goals | fiscal_year | B-Tree |
| goals | status | B-Tree |
| goal_assignments | goal_id | B-Tree |
| goal_assignments | officer_id | B-Tree |
| goal_assignments | status | B-Tree |
| activities | goal_id | B-Tree |
| activities | assignment_id | B-Tree |
| activities | author_id | B-Tree |
| activities | status | B-Tree |
| activities | quarter | B-Tree |
| activities | (goal_id, quarter) | Composite |
| activity_evidence | activity_id | B-Tree |
| approvals | activity_id | Unique |
| approvals | reviewer_id | B-Tree |
| approvals | status | B-Tree |
| notifications | user_id | B-Tree |
| notifications | status | B-Tree |
| notifications | created_at | B-Tree |
| notifications | (user_id, status) | Composite |

## 15.4 Performance

### Caching Strategy
- Cache frequently accessed reference data (roles, permissions)
- Cache dashboard statistics with short TTL (5-10 minutes)
- Use HTTP caching headers for read-only endpoints
- Consider Redis for session caching and rate limiting

### Pagination
- All list endpoints must support pagination
- Default page size: 25 items
- Maximum page size: 100 items
- Return total count and pagination metadata

## 15.5 Security

### Authentication Security
- All passwords hashed using bcrypt or Argon2id
- JWT tokens with short expiration (1 hour access, 7 days refresh)
- HTTP-only cookies for token storage
- Rate limiting on login endpoints (max 5 attempts per minute)
- Account lockout after failed attempts

### Authorization Security
- Permission checks on every API endpoint
- Resource ownership validation (users can only modify their own activities unless they have elevated permissions)
- SQL injection prevention via parameterized queries (Drizzle ORM handles this)
- CORS configuration for allowed origins only

### Data Security
- File upload validation (type, size, virus scanning)
- Supabase Storage with private buckets and signed URLs
- Audit logging for all data modifications
- PII data minimization in logs

## 15.6 Audit Logging

### What to Audit
- All CREATE, UPDATE, DELETE operations on business tables
- User login/logout events
- Permission changes
- Approval decisions
- Report generation and export

### Audit Record Structure
| Field | Description |
|-------|-------------|
| `action` | CREATE, UPDATE, DELETE, LOGIN, LOGOUT, APPROVE, etc. |
| `table_name` | Affected table |
| `record_id` | ID of affected record |
| `user_id` | User who performed the action |
| `old_values` | Previous values (for UPDATE/DELETE) |
| `new_values` | New values (for CREATE/UPDATE) |
| `timestamp` | When the action occurred |
| `ip_address` | Client IP address |

## 15.7 Validation

### Input Validation
- All API inputs validated using Zod schemas
- Type-safe validation matching Drizzle schema types
- Custom validation rules for business logic (e.g., deadline >= start_date)
- Error messages returned in standardized format

### Validation Error Response
```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## 15.8 Scalability

### Horizontal Scaling
- Stateless API design (no server-side session storage)
- Database read replicas for read-heavy workloads
- CDN for static assets and file downloads
- Message queue for background jobs (report generation, email notifications)

### Vertical Scaling
- Database connection pooling
- Query optimization and indexing
- Caching at multiple levels (application, database, CDN)

---

# Chapter 16 — Conclusion

## 16.1 Architecture Summary

The CDPMS backend is designed as a **modular, type-safe, role-based system** built on Next.js, PostgreSQL, Drizzle ORM, and Supabase Auth. The architecture follows a clean layered approach:

1. **API Layer** (Next.js Route Handlers) — RESTful endpoints with authentication and authorization middleware
2. **Service Layer** — Business logic, validation, and transaction management
3. **Data Access Layer** (Drizzle ORM) — Type-safe database queries with full TypeScript inference
4. **Database Layer** (PostgreSQL) — Relational schema with 10 core tables, indexes, constraints, and audit triggers

## 16.2 Module Connectivity

Every frontend module maps to a set of database tables and API endpoints:

| Frontend Module | Database Tables | API Endpoints |
|----------------|-----------------|---------------|
| Dashboard | All (aggregated views) | `/api/v1/dashboard` (aggregated) |
| Users | `users`, `roles` | `/api/v1/users` |
| Roles & Permissions | `roles`, `permissions`, `role_permissions` | `/api/v1/roles`, `/api/v1/permissions` |
| Goals | `goals` | `/api/v1/goals` |
| Goal Assignment | `goal_assignments` | `/api/v1/assignments` |
| Activities | `activities` | `/api/v1/activities` |
| Activity Evidence | `activity_evidence` | `/api/v1/evidence` |
| Approvals | `approvals` | `/api/v1/approvals` |
| Notifications | `notifications` | `/api/v1/notifications` |
| Reports | `reports` (computed from activities) | `/api/v1/reports` |
| Performance | `performance` (computed from activities) | `/api/v1/performance` |
| Settings | Configuration storage | `/api/v1/settings` |

## 16.3 Data Flow

```
User Action → API Route → Middleware (Auth + Permission) → Service (Business Logic) → Drizzle ORM → PostgreSQL
```

## 16.4 Implementation Readiness

This document provides sufficient detail for backend development to proceed module by module:

- ✅ Database schema fully designed (10 tables, relationships, constraints, indexes)
- ✅ API endpoints fully specified (routes, methods, request/response bodies, auth requirements)
- ✅ Authentication and authorization model defined (Supabase Auth, RBAC, permission matrix)
- ✅ Drizzle ORM schema designed with type inference
- ✅ SQL schema provided for direct database creation
- ✅ Folder structure proposed with clear separation of concerns
- ✅ Development roadmap divided into 5 phases with clear deliverables
- ✅ Best practices documented (security, performance, audit, validation, scalability)

## 16.5 Next Steps

1. Review and approve this design document
2. Set up PostgreSQL database and Supabase project
3. Initialize Drizzle ORM with the provided schema
4. Begin Phase 1 implementation (Foundation & Authentication)
5. Proceed through phases 2-5 as outlined in the roadmap

---

**End of Document**  
CDPMS Backend Architecture Blueprint v1.0  
Designed for implementation-ready backend development