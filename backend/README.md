## Quick Start
### Clone the Repository
- `git clone https://github.com/sil-co/auto_writing_pub.git`
- `cd auto_writing_pug/backend`

### Set Up Environment Variables
- Create `.env` (`/auto_writing_pub/backend/.env`)
```.env
OPENAI_API_KEY=YourAPI
POSTGRES_USER=example-user
POSTGRES_PASSWORD=example-pass
POSTGRES_DB=example-db
PGADMIN_DEFAULT_EMAIL=admin@example.com
PGADMIN_DEFAULT_PASSWORD=admin-pass
DATABASE_URL="postgresql://example-user:example-pass@localhost:5432/example-db"
USER_AUTH_SECRET_KEY=any
ALLOWED_ORIGINS=http://localhost:5173 # React URL
```

### Database setup
- Create `.env` (if not existing)
- Start docker: `docker-compose up --build` 
- Permission
  ```
  $ docker exec -it writing-postgres psql -U ${POSTGRES_USER} -d ${POSTGRES_DB}
  # GRANT ALL PRIVILEGES ON DATABASE "${writing-db}" TO "${writing-user}";
  # GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO "writing-user";
  # GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO "writing-user";
  # ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL PRIVILEGES ON TABLES to "writing-user";
  ```
- Create migration: `pnpm exec prisma migrate dev --name init`
- Generate the prisma client: `pnpm exec prisma generate`

#### How to check actual value (Method 1)
- Run: `pnpm exec prisma studio --config ./prisma.config.ts`
- Access prisma studio
- You can check the actual value.

#### How to check actual value (Method 2)
- Check the pgAdmin: 
    - Open `localhost:8080`
    - Login
    - Click "Add new server"
    - Set name (any)
    - Open "Connection" tab
    - Host name: `postgres`
      Maintenance database: `<${POSTGRES_DB}>` (need to check `.env`)
      Username: `<${POSTGRES_USER}>` (need to check `.env`)
      Password: `<${POSTGRES_PASSWORD}>` (need to check `.env`)
    - Click "Save" -> connected
- Open `Databases -> <your-database-name> -> Schemas -> public -> Tables`
- Right-click -> `View/Edit Data` -> `All Rows`
- You can check the actual value.

### Install Dependencies
- `npm install` or `pnpm install`

### Run Prisma Migrations
- `npx prisma migrate dev --name init` or `pnpm exec prisma migrate dev --name init`
- `npx prisma generate` or `pnpm exec prisma generate`

### Start Server
- `npm run server` or `pnpm run server`
