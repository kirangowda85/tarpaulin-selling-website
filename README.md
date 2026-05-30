# Tarpaulin Selling Website

Production-ready full-stack scaffold for selling GSM tarpaulins with catalogue browsing, custom-size pricing, WhatsApp ordering, and an admin API.

## Stack

- Frontend: React + Vite + TypeScript
- Backend: Spring Boot Java, Spring Data JPA, REST APIs
- Database: MySQL

## Run Locally

Backend:

```bash
cd backend
mvn spring-boot:run
```

The backend expects MySQL on `localhost:3306` by default and uses:

```text
DB_URL=jdbc:mysql://localhost:3306/tarpaulin_store?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
DB_USERNAME=root
DB_PASSWORD=password
```

Override those environment variables if your local MySQL credentials are different. The schema and seed data are in `docs/schema.sql`.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Default frontend API base: `http://localhost:8080/api`

## Folders

- `frontend/` - responsive storefront and admin panel UI
- `backend/` - Spring Boot REST API
- `docs/schema.sql` - MySQL database schema and seed data
- `docs/API.md` - REST API documentation
