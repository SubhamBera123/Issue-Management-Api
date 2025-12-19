# Multi-Tenant Issue & Activity Management API

A backend REST API built using NestJS for managing issues across multiple organizations (tenants).  
Each organization has strictly isolated data, and users interact with the system based on role-based authorization.

This project was implemented as part of a time-boxed backend hiring assignment (2 hours), with focus on correct architecture, multi-tenancy enforcement, and authorization rather than feature completeness.

---

## Technology Stack

- Runtime: Node.js  
- Framework: NestJS (latest stable)  
- Language: TypeScript  
- Database: SQLite (can be replaced with PostgreSQL)  
- ORM: Prisma  
- API Type: REST (JSON)  
- Authentication: Not implemented (explicitly out of scope)

---

## Core Features

- Multi-tenant backend architecture
- Strict organization-level data isolation
- Issue creation, retrieval, update, and deletion
- Role-based authorization (ADMIN / MEMBER)
- Persistent activity logging on issue updates
- Clean modular NestJS structure

---

## User Context (Mocked)

Authentication is not implemented as per the assignment instructions.  
Instead, user context is mocked using HTTP request headers.

### Required Headers

x-user-id: user_1
x-org-id: org_1
x-user-role: ADMIN | MEMBER