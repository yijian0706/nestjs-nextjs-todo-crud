# Full-Stack Todo List Assignment

## Project Overview
A simple To-do List application built with a NestJS GraphQL backend and a Next.js frontend. 

## Technical Requirements Met
- **Backend:** NestJS with GraphQL Resolver (Schema-first approach).
- **ORM:** Prisma with SQLite for easy local setup.
- **CRUD:** Complete Create, Read, Update, and Delete functionality.
- **Frontend:** Next.js UI using Apollo Client for GraphQL mutations and queries.
- **State Management:** Implementation of Apollo Cache updates for a flicker-free user experience.

## Project Structure
- `/todo-backend`: NestJS API and Prisma schema.
- `/todo-frontend`: Next.js application and Apollo configuration.

## How to Run

### Frontend and Backend Setup
```bash
cd todo-frontend
npm install
npm run dev

cd todo-backend
npm install
npx prisma migrate dev --name init
npm run start:dev
