# Gift List

Gift List is a full-stack web application that makes creating, managing, and sharing wishlists simple. Users can share their lists with friends and family, who can mark items as purchased without revealing their purchases to the list owner. This helps prevent duplicate gifts while keeping the surprise intact.

**Live application:** [giftlist.dev](https://giftlist.dev)

## Features

- Create, edit, delete, and share gift lists.
- Add items with quantities, descriptions, images, and product links.
- Track purchases without revealing them to the list owner.
- Create lists with or without an account.
- Manage lists and access permissions through authenticated accounts.
- Access and edit anonymous lists through unique links.
- Save shared lists to an account for easy access.

## Technology Stack

| Category | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript, REST APIs |
| Database | PostgreSQL, Prisma ORM |
| Authentication | Auth0, JWT |
| Cloud Infrastructure | AWS Amplify, EC2, ECR, RDS, Application Load Balancer |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Testing | Vitest |

## Architecture

Gift List uses a decoupled frontend and backend architecture. The Next.js frontend communicates with a containerized Express REST API, which manages application logic, authentication, authorization, and database interactions.

```mermaid
flowchart TD
    User[User] --> Frontend[Next.js - AWS Amplify]
    Frontend --> Auth[Auth0]
    Frontend --> ALB[Application Load Balancer]
    ALB --> Backend[Express API - Docker / AWS EC2]
    Backend --> Database[PostgreSQL - AWS RDS]
    Backend -. JWT validation .-> Auth
    GitHub[GitHub Actions] --> ECR[AWS ECR]
    ECR --> Backend
```

## Cloud Migration

Gift List was originally built using Next.js serverless API routes and deployed on Vercel. As the application evolved, the backend was migrated to a standalone Express REST API hosted on AWS.

The migration separated frontend and backend responsibilities, introduced containerized deployments, and provided greater control over the application's infrastructure, testing, and deployment workflows.

## Authentication and Security

- Auth0 provides user authentication and JWT-based API authorization.
- Unique links allow anonymous users to create and manage lists without requiring an account.
- Access controls protect authenticated lists and restrict unauthorized modifications.
- Database transactions help maintain data consistency during related operations.

## Testing and CI/CD

The backend includes 120 automated tests written with Vitest and uses a dedicated PostgreSQL test environment.

GitHub Actions supports automated CI/CD workflows, while Docker provides consistent backend deployments. Prisma manages the database schema and automated database migrations.

## Project Goals

Gift List was developed as an independent personal project to solve a practical problem while gaining hands-on experience with full-stack development, cloud infrastructure, API design, authentication, automated testing, and maintaining a live application.

The project continues to evolve with a focus on usability, reliability, security, and maintainability.

