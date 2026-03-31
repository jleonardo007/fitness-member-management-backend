# Fitness Member Management Backend

This is the backend for a fitness membership management system.

## Features:

- User authentication
- Plan and membership management
- Member check-ins
- Session control and token revocation
- Optimized indexes for frequent queries (user, memberships, check-ins, sessions)

## Requirements

- Node.js 20+ (recommended)
- npm

### Quick start:

1. Set environment variables in `.env` as specified in `.env.example`.
2. Run `npm install` to prevent typescript errors in your text editor.
3. Run `docker compose up` and wait to DB and API starts.
4. Run migrations: `npm run migration:run`.
5. Run `npm seed:run` to add an initial admin and memebership plans
6. Check API docs in 'http://localhost:3000/api/docs/'
7. Run tests
   - Run`npm migration:test:run` to apply migrations in test DB
   - Run`npm test:integration` to test the membership flow.

### Migrations

You can add a new migration with `npm run migration:generate --name migration-name` or `npm run migration:create --name migration-name` to create a manual migration

> This repo uses this [Node.js/TypeScript scaffold](https://github.com/jleonardo007/nodejs-postgresql-scaffold)
