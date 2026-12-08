# Operativo

Desktop operations app for SAPASAC, a water utility in Coacalco, Mexico. Staff use it to register and track service reports (leaks, drainage, water supply), manage employees and service departments, search the report history and print reports from the desktop app.

![New report form](screens/Nuevo_reporte.jpg)

## Stack

- **Tauri 2** — desktop shell and native APIs
- **Rust** — backend commands, Diesel ORM, MySQL
- **React 19 + TypeScript** — UI
- **React Router 7** — routing
- **MUI 7** — component library
- **Vite 7** — dev server and bundling

## Features

- Login with bcrypt-hashed passwords and JWT session tokens.
- Create, update and archive service reports, with a "today's reports" view and a searchable history.
- Employee and service-department management.
- Report printing from the desktop app.
- Native window lifecycle: the app updates the employee status when the window is closed.

## Project structure

```text
src/                  React app (screens, components, controllers)
src-tauri/src/        Rust backend: db, credentials, reports, employees, departments
src-tauri/migrations/ Diesel SQL migrations
screens/              App screenshots
```

## Run locally

Requirements: Node.js 18+, Rust toolchain and a MySQL database.

1. Copy the environment template and fill in your own values:

   ```bash
   cp src-tauri/.env.example src-tauri/.env
   ```

   Never commit the real `src-tauri/.env`; it holds the database credentials and the JWT secret.

2. Install dependencies:

   ```bash
   yarn install
   ```

3. Apply the SQL migrations in `src-tauri/migrations/`.

4. Start the app:

   ```bash
   yarn tauri dev
   ```

## Build

```bash
yarn tauri build
```

Installers are written to `src-tauri/target/release/bundle/`.
